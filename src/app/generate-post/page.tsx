"use client";

import { useForm } from '@tanstack/react-form';
import React, { useState } from 'react';

export default function GeneratePostPage() {
  const [generatedPost, setGeneratedPost] = useState<string>('');
  const [error, setError] = useState<string>('');

  const form = useForm({
    defaultValues: {
      prompt: '',
    },
    onSubmit: async ({ value }) => {
      setError('');
      setGeneratedPost('');
      try {
        const response = await fetch('/api/generate-post', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(value),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to generate post');
        }

        const data = await response.json();
        setGeneratedPost(data.text);
      } catch (err: any) {
        setError(err.message);
      }
    },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Generate a new Post</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="max-w-xl mx-auto"
      >
        <form.Field
          name="prompt"
          children={(field) => (
            <div className="mb-4">
              <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-2">
                What do you want to post about?
              </label>
              <textarea
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="w-full p-2 border rounded"
                rows={4}
              />
            </div>
          )}
        />
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <button type="submit" disabled={!canSubmit} className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400">
              {isSubmitting ? 'Generating...' : 'Generate Post'}
            </button>
          )}
        />
      </form>

      {error && (
        <div className="mt-8 p-4 bg-red-100 text-red-700 border border-red-400 rounded">
          <p className="font-bold">Error:</p>
          <p>{error}</p>
        </div>
      )}

      {generatedPost && (
        <div className="mt-8 p-4 bg-gray-100 border rounded">
          <h2 className="text-2xl font-bold mb-4">Generated Post:</h2>
          <p>{generatedPost}</p>
        </div>
      )}
    </div>
  );
}
