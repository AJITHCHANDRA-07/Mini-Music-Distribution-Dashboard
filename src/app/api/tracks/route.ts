import { NextRequest, NextResponse } from 'next/server';

// Mock data for tracks
const tracks = [
  {
    id: 1,
    image: "https://picsum.photos/300/300?random=1",
    title: "Midnight Dreams",
    artist: "Luna Rodriguez",
    releaseDate: "2024-01-15",
    genre: "Pop",
    status: "Published"
  },
  {
    id: 2,
    image: "https://picsum.photos/300/300?random=2",
    title: "Electric Nights",
    artist: "The Neon Collective",
    releaseDate: "2024-02-20",
    genre: "Electronic",
    status: "Live"
  },
  {
    id: 3,
    image: "https://picsum.photos/300/300?random=3",
    title: "Acoustic Soul",
    artist: "Marcus Johnson",
    releaseDate: "2024-03-10",
    genre: "Folk",
    status: "Published"
  },
  {
    id: 4,
    image: "https://picsum.photos/300/300?random=4",
    title: "Bass Drop Revolution",
    artist: "DJ Frequency",
    releaseDate: "2024-04-05",
    genre: "EDM",
    status: "Processing"
  },
  {
    id: 5,
    image: "https://picsum.photos/300/300?random=5",
    title: "Vintage Vibes",
    artist: "The Retro Band",
    releaseDate: "2024-05-12",
    genre: "Rock",
    status: "Draft"
  },
  {
    id: 6,
    image: "https://picsum.photos/300/300?random=6",
    title: "Jazz Fusion",
    artist: "Smooth Operators",
    releaseDate: "2024-06-18",
    genre: "Jazz",
    status: "Published"
  },
  {
    id: 7,
    image: "https://picsum.photos/300/300?random=7",
    title: "Hip Hop Chronicles",
    artist: "MC Wordsmith",
    releaseDate: "2024-07-22",
    genre: "Hip Hop",
    status: "Live"
  },
  {
    id: 8,
    image: "https://picsum.photos/300/300?random=8",
    title: "Classical Reimagined",
    artist: "Modern Symphony",
    releaseDate: "2024-08-30",
    genre: "Classical",
    status: "Published"
  }
];


export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      data: tracks,
      total: tracks.length
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tracks' },
      { status: 500 }
    );
  }
}

// POST /api/tracks - Add a new track
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const { image, title, artist, releaseDate, genre } = body;

    if (!image || !title || !artist || !releaseDate || !genre) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: image, title, artist, releaseDate, genre'
        },
        { status: 400 }
      );
    }

    // Create new track
    const newTrack = {
      id: Math.max(...tracks.map(t => t.id)) + 1,
      image: image.trim(),
      title: title.trim(),
      artist: artist.trim(),
      releaseDate,
      genre,
      status: "Draft" // New tracks start as draft
    };

    // Add to tracks array
    tracks.push(newTrack);

    return NextResponse.json({
      success: true,
      data: newTrack,
      message: 'Track created successfully'
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create track' },
      { status: 500 }
    );
  }
}
