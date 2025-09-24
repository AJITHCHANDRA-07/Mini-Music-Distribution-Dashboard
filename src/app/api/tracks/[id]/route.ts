import { NextRequest, NextResponse } from 'next/server';

// Mock data for tracks (same as in main route)
const tracks = [
  {
    id: 1,
    title: "Midnight Dreams",
    artist: "Luna Rodriguez",
    releaseDate: "2024-01-15",
    genre: "Pop",
    status: "Published"
  },
  {
    id: 2,
    title: "Electric Nights",
    artist: "The Neon Collective",
    releaseDate: "2024-02-20",
    genre: "Electronic",
    status: "Live"
  },
  {
    id: 3,
    title: "Acoustic Soul",
    artist: "Marcus Johnson",
    releaseDate: "2024-03-10",
    genre: "Folk",
    status: "Published"
  },
  {
    id: 4,
    title: "Bass Drop Revolution",
    artist: "DJ Frequency",
    releaseDate: "2024-04-05",
    genre: "EDM",
    status: "Processing"
  },
  {
    id: 5,
    title: "Vintage Vibes",
    artist: "The Retro Band",
    releaseDate: "2024-05-12",
    genre: "Rock",
    status: "Draft"
  },
  {
    id: 6,
    title: "Jazz Fusion",
    artist: "Smooth Operators",
    releaseDate: "2024-06-18",
    genre: "Jazz",
    status: "Published"
  },
  {
    id: 7,
    title: "Hip Hop Chronicles",
    artist: "MC Wordsmith",
    releaseDate: "2024-07-22",
    genre: "Hip Hop",
    status: "Live"
  },
  {
    id: 8,
    title: "Classical Reimagined",
    artist: "Modern Symphony",
    releaseDate: "2024-08-30",
    genre: "Classical",
    status: "Published"
  }
];

// GET /api/tracks/[id] - Return specific track by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const trackId = parseInt(id);
    
    if (isNaN(trackId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid track ID' },
        { status: 400 }
      );
    }

    const track = tracks.find(t => t.id === trackId);
    
    if (!track) {
      return NextResponse.json(
        { success: false, error: 'Track not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: track
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch track' },
      { status: 500 }
    );
  }
}
