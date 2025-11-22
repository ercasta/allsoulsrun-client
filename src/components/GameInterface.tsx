import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiClient, type Game, type Event } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { PlayCircle, Trophy, Loader2 } from 'lucide-react';

export function GameInterface() {
  const [game, setGame] = useState<Game | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [lastIncrementEvents, setLastIncrementEvents] = useState<Event[]>([]);
  const [pointsGained, setPointsGained] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Load or create game on mount
  useEffect(() => {
    loadGame();
  }, []);

  const loadGame = async () => {
    setIsLoading(true);
    try {
      const games = await apiClient.listGames();
      
      if (games.length > 0) {
        // Use the first game
        setGame(games[0]);
      } else {
        // Create a new game
        const newGame = await apiClient.createGame({
          game_name: 'My Run',
          step_length: 1.0,
          max_steps_per_request: 100,
        });
        setGame(newGame);
        toast({
          title: 'Game Created',
          description: 'Your new game has been created!',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to load game',
        variant: 'destructive',
      });
      
      // If unauthorized, redirect to login
      if (error instanceof Error && error.message.includes('401')) {
        navigate('/login');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const advanceGame = async () => {
    if (!game) return;

    setIsAdvancing(true);
    try {
      const response = await apiClient.advanceGame(game.game_id, {
        steps: 10,
        from_increment: game.state.current_increment,
      });

      // Calculate points gained from events
      const points = response.events.reduce((total, event) => {
        if (event.event_type === 'points_earned' && typeof event.data.points === 'number') {
          return total + event.data.points;
        }
        return total;
      }, 0);

      setLastIncrementEvents(response.events);
      setPointsGained(points);

      // Update game state
      const updatedGame = await apiClient.getGame(game.game_id);
      setGame(updatedGame);

      toast({
        title: 'Progress!',
        description: `You took 10 steps and earned ${points} points!`,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to advance game',
        variant: 'destructive',
      });
    } finally {
      setIsAdvancing(false);
    }
  };

  const handleLogout = () => {
    apiClient.clearToken();
    navigate('/login');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!game) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>No Game Found</CardTitle>
            <CardDescription>Failed to load or create a game</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={loadGame} className="w-full">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{game.game_name}</h1>
        <Button variant="outline" onClick={handleLogout}>
          Logout
        </Button>
      </div>

      {/* Points Display */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Total Points
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-5xl font-bold text-center">
            {game.state.tracker.total_points}
          </div>
        </CardContent>
      </Card>

      {/* Game Stats */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Game Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Current Increment:</span>
            <span className="font-semibold">{game.state.current_increment}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Step Length:</span>
            <span className="font-semibold">{game.step_length}m</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status:</span>
            <span className={`font-semibold ${game.state.locked ? 'text-yellow-500' : 'text-green-500'}`}>
              {game.state.locked ? 'Processing' : 'Ready'}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Last Increment Results */}
      {lastIncrementEvents.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Last Increment</CardTitle>
            <CardDescription>Points earned: {pointsGained}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lastIncrementEvents.map((event, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Step {event.step}:</span>
                  {event.event_type === 'points_earned' && (
                    <span className="font-semibold text-green-600">
                      +{event.data.points} points
                    </span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Advance Button */}
      <Card>
        <CardContent className="pt-6">
          <Button
            onClick={advanceGame}
            disabled={isAdvancing || game.state.locked}
            className="w-full h-16 text-lg"
            size="lg"
          >
            {isAdvancing ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Advancing...
              </>
            ) : (
              <>
                <PlayCircle className="mr-2 h-5 w-5" />
                Take 10 Steps
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
