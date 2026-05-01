const SkeletonCard = () => {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col h-full animate-pulse-slow p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-5 rounded-md bg-border"></div>
        <div className="h-3 w-20 bg-border rounded"></div>
      </div>
      
      <div className="h-6 bg-border rounded w-full mb-2"></div>
      <div className="h-6 bg-border rounded w-3/4 mb-4"></div>
      
      <div className="flex gap-2 mb-4">
        <div className="h-4 w-12 bg-border rounded"></div>
        <div className="h-4 w-12 bg-border rounded"></div>
      </div>
      
      <div className="w-full h-40 bg-cardHover rounded-xl mt-auto"></div>
      
      <div className="flex items-center justify-between pt-4 mt-4 border-t border-border/30">
        <div className="flex gap-4">
          <div className="h-4 w-8 bg-border rounded"></div>
          <div className="h-4 w-8 bg-border rounded"></div>
        </div>
        <div className="h-6 w-6 bg-border rounded-lg"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
