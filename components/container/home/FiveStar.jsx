import React from 'react';
import Container from '../../common/Container';

const FiveStar = () => {
  return (
    <div className="bg-gradient-to-r from-secondary to-secondary-light py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzZkY2UzZSIgZmlsbC1vcGFjaXR5PSIwLjA1Ii8+Cjwvc3ZnPgo=')] opacity-50"></div>
      <Container className="relative z-10">
        <div className="flex flex-col items-center justify-center text-center space-y-10">
          {/* 5 Star Rating */}
          <div className="flex items-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-12 h-12 text-primary fill-current drop-shadow-lg animate-pulse"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          
          {/* Award Text */}
          <div className="space-y-4">
            <p className="text-white text-4xl lg:text-5xl font-bold">
              Voted #1 Outreach Software
            </p>
            <p className="text-primary text-2xl lg:text-3xl font-semibold">
              5 Years in a Row
            </p>
          </div>
          
          {/* Award Badge */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-8 py-3">
            <p className="text-white/90 font-medium">Industry Leading Solution</p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default FiveStar;