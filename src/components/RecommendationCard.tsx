'use client';

interface RecommendationCardProps {
  career: string;
  likelihood: number;
}

export default function RecommendationCard({ career, likelihood }: RecommendationCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-semibold text-gray-800">{career}</span>
        <span className="text-sm font-bold text-blue-600">{likelihood}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-blue-500 transition-all"
          style={{ width: `${likelihood}%` }}
        />
      </div>
    </div>
  );
}
