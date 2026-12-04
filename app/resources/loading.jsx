import React from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function ResourcesLoading() {
  return (
    <div className="min-h-[72vh] pt-28 pb-16 flex items-center justify-center">
      <LoadingSpinner fullScreen={false} message="Loading Academic Resources" />
    </div>
  );
}
