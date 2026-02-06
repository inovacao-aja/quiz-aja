export default function ProgressBar({ current, total }) {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="w-full mb-6">
      <div className="w-full h-1 rounded-sm bg-[#222222] overflow-hidden">
        <div
          className="h-full rounded-sm transition-all duration-300 bg-white"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-[14px] text-[#999999] mt-3">
        Pergunta {current + 1} de {total}
      </p>
    </div>
  );
}
