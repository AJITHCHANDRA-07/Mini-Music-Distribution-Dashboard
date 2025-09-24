'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Layout from '@/components/Layout';
import { fetchTrack, Track } from '@/utils/api';

interface TrackDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function TrackDetailsPage({ params }: TrackDetailsPageProps) {
  const [track, setTrack] = useState<Track | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [trackId, setTrackId] = useState<string>('');

  useEffect(() => {
    const getParams = async () => {
      const resolvedParams = await params;
      setTrackId(resolvedParams.id);
    };
    getParams();
  }, [params]);

  useEffect(() => {
    if (trackId) {
      loadTrack();
    }
  }, [trackId]);

  const loadTrack = async () => {
    setIsLoading(true);
    setError('');

    try {
      const id = parseInt(trackId);
      
      if (isNaN(id)) {
        setError('Invalid track ID');
        setIsLoading(false);
        return;
      }

      const response = await fetchTrack(id);
      
      if (response.success && response.data) {
        setTrack(response.data);
      } else {
        setError(response.error || 'Track not found');
      }
    } catch (err) {
      setError('Failed to load track details');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      'Published': 'bg-green-100 text-green-800 border-green-200',
      'Live': 'bg-blue-100 text-blue-800 border-blue-200',
      'Draft': 'bg-gray-100 text-gray-800 border-gray-200',
      'Processing': 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${statusStyles[status as keyof typeof statusStyles] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
        {status}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Published':
        return (
          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'Live':
        return (
          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        );
      case 'Processing':
        return (
          <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb Skeleton */}
          <div className="mb-6">
            <div className="h-4 bg-gray-200 rounded w-64 animate-pulse"></div>
          </div>
          
          {/* Header Skeleton */}
          <div className="bg-white shadow-sm rounded-lg p-8 mb-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="h-8 bg-gray-200 rounded w-3/4 mb-4 animate-pulse"></div>
                <div className="h-6 bg-gray-200 rounded w-1/2 mb-4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
              </div>
              <div className="h-16 w-16 bg-gray-200 rounded-lg animate-pulse"></div>
            </div>
          </div>

          {/* Content Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white shadow-sm rounded-lg p-6">
                <div className="h-6 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div>
                <div className="space-y-3">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white shadow-sm rounded-lg p-6">
                <div className="h-6 bg-gray-200 rounded w-32 mb-4 animate-pulse"></div>
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-4 bg-gray-200 rounded animate-pulse"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li>
                <Link href="/dashboard" className="hover:text-purple-600 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </li>
              <li className="text-gray-900">Track Details</li>
            </ol>
          </nav>

          {/* Error State */}
          <div className="bg-white shadow-sm rounded-lg p-8 text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
              <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Track Not Found</h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <div className="space-x-3">
              <button
                onClick={loadTrack}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
              >
                Try Again
              </button>
              <Link
                href="/dashboard"
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Back to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!track) {
    return null;
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/dashboard" className="hover:text-purple-600 transition-colors">
                Dashboard
              </Link>
            </li>
            <li>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </li>
            <li className="text-gray-900">{track.title}</li>
          </ol>
        </nav>

        {/* Track Header */}
        <div className="bg-white shadow-sm rounded-lg p-8 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1 mb-6 lg:mb-0">
              <div className="flex items-center mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mr-4">{track.title}</h1>
                {getStatusBadge(track.status)}
              </div>
              <p className="text-xl text-gray-600 mb-2">by {track.artist}</p>
              <p className="text-gray-500">{track.genre} • Released {formatDate(track.releaseDate)}</p>
            </div>
            
            {/* Track Artwork */}
            <div className="flex-shrink-0">
              <img
                src={track.image}
                alt={`${track.title} artwork`}
                className="w-32 h-32 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Track Information */}
            <div className="bg-white shadow-sm rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Track Information</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Track ID</dt>
                  <dd className="mt-1 text-sm text-gray-900">#{track.id}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd className="mt-1 flex items-center">
                    {getStatusIcon(track.status)}
                    <span className="ml-2 text-sm text-gray-900">{track.status}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Artist</dt>
                  <dd className="mt-1 text-sm text-gray-900">{track.artist}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Genre</dt>
                  <dd className="mt-1 text-sm text-gray-900">{track.genre}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Release Date</dt>
                  <dd className="mt-1 text-sm text-gray-900">{formatDate(track.releaseDate)}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Added</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {new Date().toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Distribution Status */}
            <div className="bg-white shadow-sm rounded-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Distribution Status</h2>
              <div className="space-y-4">
                {/* Mock distribution platforms */}
                {[
                  { name: 'Spotify', status: track.status === 'Live' ? 'Live' : track.status === 'Published' ? 'Processing' : 'Pending', icon: '🎵' },
                  { name: 'Apple Music', status: track.status === 'Live' ? 'Live' : track.status === 'Published' ? 'Processing' : 'Pending', icon: '🍎' },
                  { name: 'YouTube Music', status: track.status === 'Live' ? 'Live' : track.status === 'Published' ? 'Processing' : 'Pending', icon: '📺' },
                  { name: 'Amazon Music', status: track.status === 'Live' ? 'Live' : track.status === 'Published' ? 'Processing' : 'Pending', icon: '📦' },
                  { name: 'Deezer', status: track.status === 'Live' ? 'Live' : track.status === 'Published' ? 'Processing' : 'Pending', icon: '🎶' }
                ].map((platform) => (
                  <div key={platform.name} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center">
                      <span className="text-lg mr-3">{platform.icon}</span>
                      <span className="font-medium text-gray-900">{platform.name}</span>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      platform.status === 'Live' ? 'bg-green-100 text-green-800' :
                      platform.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {platform.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <div className="bg-white shadow-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Edit Track
                </button>
                <button className="w-full flex items-center justify-center px-4 py-2 border border-red-300 rounded-md text-sm font-medium text-red-700 bg-white hover:bg-red-50 transition-colors">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Delete Track
                </button>
              </div>
            </div>

            {/* Statistics */}
            <div className="bg-white shadow-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Streams</span>
                  <span className="text-sm font-medium text-gray-900">
                    {track.status === 'Live' ? '1,234' : '0'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Downloads</span>
                  <span className="text-sm font-medium text-gray-900">
                    {track.status === 'Live' ? '89' : '0'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Revenue</span>
                  <span className="text-sm font-medium text-gray-900">
                    {track.status === 'Live' ? '$12.34' : '$0.00'}
                  </span>
                </div>
              </div>
              {track.status !== 'Live' && (
                <p className="text-xs text-gray-500 mt-4">
                  Statistics will be available once your track goes live.
                </p>
              )}
            </div>

            {/* Quick Links */}
            <div className="bg-white shadow-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link
                  href="/dashboard"
                  className="block text-sm text-purple-600 hover:text-purple-700 transition-colors"
                >
                  ← Back to Dashboard
                </Link>
                <Link
                  href="/upload"
                  className="block text-sm text-purple-600 hover:text-purple-700 transition-colors"
                >
                  Upload Another Track
                </Link>
                <a
                  href="#"
                  className="block text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Download Report
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
