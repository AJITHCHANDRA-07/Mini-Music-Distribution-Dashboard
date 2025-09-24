'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTrack } from '@/utils/api';
import ImageUpload from './ImageUpload';

interface TrackFormData {
  image: string;
  title: string;
  artist: string;
  releaseDate: string;
  genre: string;
}

interface TrackFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

const musicGenres = [
  'Pop', 'Rock', 'Hip Hop', 'R&B', 'Country', 'Jazz', 'Blues', 'Classical',
  'Electronic', 'EDM', 'Folk', 'Reggae', 'Punk', 'Metal', 'Alternative',
  'Indie  ', 'Soul', 'Funk', 'Gospel', 'World', 'Latin', 'Ambient', 'Other'
];

export default function TrackForm({ onSuccess, onCancel }: TrackFormProps) {
  const [formData, setFormData] = useState<TrackFormData>({
    image: '',
    title: '',
    artist: '',
    releaseDate: '',
    genre: ''
  });
  const [errors, setErrors] = useState<Partial<TrackFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const router = useRouter();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name as keyof TrackFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    // Clear submit error
    if (submitError) setSubmitError('');
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<TrackFormData> = {};

    // Image validation
    if (!formData.image) {
      newErrors.image = 'Track artwork is required';
    }

    // Title validation
    if (!formData.title.trim()) {
      newErrors.title = 'Track title is required';
    } else if (formData.title.trim().length < 2) {
      newErrors.title = 'Track title must be at least 2 characters';
    } else if (formData.title.trim().length > 100) {
      newErrors.title = 'Track title must be less than 100 characters';
    }

    // Artist validation
    if (!formData.artist.trim()) {
      newErrors.artist = 'Artist name is required';
    } else if (formData.artist.trim().length < 2) {
      newErrors.artist = 'Artist name must be at least 2 characters';
    } else if (formData.artist.trim().length > 100) {
      newErrors.artist = 'Artist name must be less than 100 characters';
    }

    // Release date validation
    if (!formData.releaseDate) {
      newErrors.releaseDate = 'Release date is required';
    } else {
      const selectedDate = new Date(formData.releaseDate);
      const today = new Date();
      const maxDate = new Date();
      maxDate.setFullYear(today.getFullYear() + 2); // Max 2 years in future

      if (selectedDate > maxDate) {
        newErrors.releaseDate = 'Release date cannot be more than 2 years in the future';
      }
    }

    // Genre validation
    if (!formData.genre) {
      newErrors.genre = 'Genre is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await createTrack({
        image: formData.image,
        title: formData.title.trim(),
        artist: formData.artist.trim(),
        releaseDate: formData.releaseDate,
        genre: formData.genre
      });

      if (response.success) {
        setSubmitSuccess(true);
        
        // Call success callback if provided
        if (onSuccess) {
          onSuccess();
        } else {
          // Default behavior: redirect to dashboard after a short delay
          setTimeout(() => {
            router.push('/dashboard');
          }, 1500);
        }
      } else {
        setSubmitError(response.error || 'Failed to create track');
      }
    } catch (error) {
      setSubmitError('Network error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      router.push('/dashboard');
    }
  };

  // Get today's date for min attribute
  const today = new Date().toISOString().split('T')[0];
  
  // Get max date (2 years from now)
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() + 2);
  const maxDateString = maxDate.toISOString().split('T')[0];

  if (submitSuccess) {
    return (
      <div className="bg-white shadow-sm rounded-lg p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
            <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Track Uploaded Successfully!</h3>
          <p className="text-gray-600 mb-6">
            Your track &quot;{formData.title}&quot; has been added to your catalog and is now in draft status.
          </p>
          <div className="space-x-3">
            <button
              onClick={() => router.push('/dashboard')}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors"
            >
              Go to Dashboard
            </button>
              <button
                onClick={() => {
                  setSubmitSuccess(false);
                  setFormData({ image: '', title: '', artist: '', releaseDate: '', genre: '' });
                }}
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Upload Another
              </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm rounded-lg">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Upload New Track</h2>
        <p className="text-sm text-gray-600 mt-1">
          Add a new track to your music catalog. All fields are required.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Submit Error */}
        {submitError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Upload Failed</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{submitError}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Track Artwork */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Track Artwork *
          </label>
          <ImageUpload
            onImageSelect={(imageUrl) => setFormData(prev => ({ ...prev, image: imageUrl }))}
            currentImage={formData.image}
            disabled={isSubmitting}
          />
          {errors.image && (
            <p className="mt-1 text-sm text-red-600">{errors.image}</p>
          )}
        </div>

        {/* Track Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Track Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
              errors.title ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="Enter your track title"
            disabled={isSubmitting}
            maxLength={100}
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {formData.title.length}/100 characters
          </p>
        </div>

        {/* Artist Name */}
        <div>
          <label htmlFor="artist" className="block text-sm font-medium text-gray-700 mb-2">
            Artist Name *
          </label>
          <input
            type="text"
            id="artist"
            name="artist"
            value={formData.artist}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors ${
              errors.artist ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
            placeholder="Enter the artist name"
            disabled={isSubmitting}
            maxLength={100}
          />
          {errors.artist && (
            <p className="mt-1 text-sm text-red-600">{errors.artist}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            {formData.artist.length}/100 characters
          </p>
        </div>

        {/* Release Date */}
        <div>
          <label htmlFor="releaseDate" className="block text-sm font-medium text-gray-700 mb-2">
            Release Date *
          </label>
          <input
            type="date"
            id="releaseDate"
            name="releaseDate"
            value={formData.releaseDate}
            onChange={handleInputChange}
            min={today}
            max={maxDateString}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors text-white ${
              errors.releaseDate ? 'border-red-300 bg-red-50' : 'border-gray-300 bg-white'
            }`}
            style={{ colorScheme: 'dark' }}
            disabled={isSubmitting}
          />
          {errors.releaseDate && (
            <p className="mt-1 text-sm text-red-600">{errors.releaseDate}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Select your planned release date (today or future date)
          </p>
        </div>

        {/* Genre */}
        <div>
          <label htmlFor="genre" className="block text-sm font-medium text-white mb-2">
            Genre *
          </label>
          <select
            id="genre"
            name="genre"
            value={formData.genre}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors bg-black bg-opacity-25 text-white ${
              errors.genre ? 'border-red-300 bg-red-50' : 'border-gray-300'
            }`}
            disabled={isSubmitting}
          >
            {musicGenres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
          {errors.genre && (
            <p className="mt-1 text-sm text-red-600">{errors.genre}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Choose the genre that best describes your track
          </p>
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row sm:justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Uploading...
              </>
            ) : (
              <>
                <svg className="-ml-1 mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                Upload Track
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
