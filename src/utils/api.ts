// API utility functions

export interface Track {
  id: number;
  image: string;
  title: string;
  artist: string;
  releaseDate: string;
  genre: string;
  status: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  total?: number;
}

// Base API request function
const apiRequest = async <T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(endpoint, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    return {
      success: false,
      error: 'Network error occurred',
    };
  }
};

// Fetch all tracks
export const fetchTracks = async (): Promise<ApiResponse<Track[]>> => {
  return apiRequest<Track[]>('/api/tracks');
};

// Fetch single track by ID
export const fetchTrack = async (id: number): Promise<ApiResponse<Track>> => {
  return apiRequest<Track>(`/api/tracks/${id}`);
};

// Create new track
export const createTrack = async (trackData: Omit<Track, 'id' | 'status'>): Promise<ApiResponse<Track>> => {
  return apiRequest<Track>('/api/tracks', {
    method: 'POST',
    body: JSON.stringify(trackData),
  });
};

// Login user
export const loginUser = async (credentials: { username: string; password: string }) => {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
};
