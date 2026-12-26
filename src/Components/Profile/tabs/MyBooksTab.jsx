import { useNavigate } from "react-router-dom";
import { useReadingProgress } from "../../../hooks/useReadingProgress";
import { Feather } from "lucide-react";
import Book3D from "../../common/Book3D";
import { getBookCoverConfig } from "../../../utils/bookCovers";

// Inline Skeleton (since SutraCardSkeleton is missing)
function SutraCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 animate-pulse">
      <div className="aspect-[2/3] w-full rounded-2xl bg-black/10" />
      <div className="h-4 w-3/4 rounded bg-black/10" />
      <div className="h-3 w-1/2 rounded bg-black/5" />
    </div>
  );
}

export default function MyBooksTab() {
  const navigate = useNavigate();
  const { progress, loading } = useReadingProgress();

  return (
    <div
      className="animate-in fade-in duration-500"
      style={{ fontFamily: "Questrial, Arial, sans-serif" }}
    >
      <div className="mb-8">
        <h2
          className="text-[28px] font-normal text-[#2A0D10] mb-1 leading-tight"
          style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
        >
          My Books
        </h2>
        <p className="text-[#5C494E] text-sm">
          Continue where you left off and explore your recently read sutras.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <SutraCardSkeleton key={n} />
          ))}
        </div>
      ) : progress.length === 0 ? (
        <div className="py-16 px-6 text-center bg-[#FFFDF9] rounded-3xl border border-[#E4D5CA]">
          <Feather className="h-8 w-8 text-[#63001E]/40 mx-auto mb-4" />
          <p className="text-[#5C494E] text-sm mb-6">You haven't opened any books recently.</p>
          <button
            onClick={() => navigate("/#reading-room")}
            className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#FF99D3] text-[#3D0012] text-sm font-normal hover:bg-[#63001E] hover:text-[#F6EFE6] transition-colors"
          >
            Explore Reading Room
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {progress.map((item) => {
            const coverConfig = getBookCoverConfig(
              item.bookTitle,
              item.coverUrl || item.imageUrl
            );
            return (
              <article
                key={item.bookId}
                onClick={() => navigate(item.lastUrl)}
                className="group flex flex-col bg-transparent text-sm cursor-pointer"
              >
                <Book3D
                  coverUrl={coverConfig.front}
                  backUrl={coverConfig.back}
                  title={item.bookTitle}
                  spineColor={coverConfig.spineColor}
                  spineLabel={coverConfig.label}
                  variant="card"
                  badge={
                    <div className="absolute right-3 top-3 z-20 rounded-full bg-[#63001E]/90 px-2.5 py-0.5 text-[10px] font-normal text-[#F6EFE6] backdrop-blur border border-white/15 uppercase tracking-[0.12em]">
                      Resume
                    </div>
                  }
                />

                {/* Metadata */}
                <div className="mt-5 flex flex-col gap-1 px-1">
                  <h4
                    style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
                    className="text-[19px] font-normal text-[#2A0D10] group-hover:text-[#63001E] transition-colors truncate"
                    title={item.bookTitle}
                  >
                    {item.bookTitle}
                  </h4>

                  {item.timestamp && (
                    <p className="text-xs font-normal text-[#7A6368] mt-0.5">
                      Last read: {new Date(item.timestamp?.toDate ? item.timestamp.toDate() : item.timestamp).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
