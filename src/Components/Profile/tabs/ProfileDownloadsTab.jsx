import { useState, useEffect } from "react";
import { Download, FileText, Trash2 } from "lucide-react";
import { db } from "../../../firebase";
import { collection, query, where, getDocs, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "../../../context/AuthContext";
import { useLanguages } from "../../../context/LanguageContext";

export default function ProfileDownloadsTab() {
  const { user } = useAuth();
  const { languages } = useLanguages();
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openingId, setOpeningId] = useState(null);

  useEffect(() => {
    if (!user) return;
    const fetchDownloads = async () => {
      try {
        const q = query(
          collection(db, "downloads"),
          where("userId", "==", user.uid)
        );
        const snap = await getDocs(q);
        const fetched = snap.docs.map(d => ({ docId: d.id, ...d.data() }));
        // Sort by timestamp descending
        fetched.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setDownloads(fetched);
      } catch (err) {
        console.error("Error fetching downloads:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDownloads();
  }, [user]);

  const handleDelete = async (docId) => {
    try {
      await deleteDoc(doc(db, "downloads", docId));
      setDownloads(prev => prev.filter(d => d.docId !== docId));
    } catch (err) {
      console.error("Error deleting download:", err);
    }
  };

  const handleOpenPdf = async (item) => {
    if (!item.pdfLink) return;
    
    // Using Google Docs Viewer forces the browser to display the PDF inline instead of downloading it.
    window.open(`https://docs.google.com/viewer?url=${encodeURIComponent(item.pdfLink)}`, "_blank");
  };

  const formatDate = (isoString) => {
    if (!isoString) return "";
    const d = new Date(isoString);
    return d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "numeric", hour12: true });
  };

  const getLanguageName = (short) => {
    if (!languages) return short;
    const langObj = languages.find(l => l.shortForm === short);
    return langObj ? langObj.name : short;
  };

  return (
    <div
      className="animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ fontFamily: "Questrial, Arial, sans-serif" }}
    >
      <div className="mb-6">
        <h2
          className="text-[28px] font-normal text-[#2A0D10] mb-1 leading-tight"
          style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
        >
          Downloads
        </h2>
        <p className="text-sm text-[#5C494E]">Manage your downloaded sutras for offline reading.</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-10">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#63001E] border-t-transparent" />
        </div>
      ) : downloads.length === 0 ? (
        <div className="bg-[#FFFDF9] rounded-3xl border border-[#E4D5CA] p-10 text-center">
          <div className="w-16 h-16 bg-[#F7DEE3]/60 rounded-full flex items-center justify-center mx-auto mb-4">
            <Download className="w-7 h-7 text-[#63001E]" />
          </div>
          <h3
            className="text-[#2A0D10] text-xl font-normal mb-2"
            style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
          >
            Download history
          </h3>
          <p className="text-sm text-[#5C494E]">Chapters you download will be listed here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {downloads.map((item) => (
            <div 
              key={item.docId} 
              className={`flex items-start sm:items-center justify-between gap-3 bg-[#FFFDF9] rounded-2xl border border-[#E4D5CA] p-4 transition-colors cursor-pointer hover:border-[#63001E]/40 hover:bg-[#FFFDF9] ${openingId === item.docId ? 'opacity-70 pointer-events-none' : ''}`}
              onClick={() => handleOpenPdf(item)}
            >
              <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                <div className="w-10 h-10 bg-[#F7DEE3]/60 rounded-xl flex items-center justify-center text-[#63001E] shrink-0 mt-0.5 sm:mt-0">
                  {openingId === item.docId ? (
                    <div className="w-4 h-4 animate-spin rounded-full border-2 border-[#63001E] border-t-transparent" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h4
                    className="text-[#2A0D10] font-normal text-lg leading-snug truncate"
                    style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
                  >
                    {item.lessonName}
                  </h4>
                  <p className="text-[#5C494E] text-xs flex flex-wrap items-center gap-1.5 mt-1 line-clamp-2 sm:line-clamp-1">
                    <span>{item.chapterName}</span>
                    {item.language && (
                      <span className="bg-[#F7DEE3] text-[#63001E] px-2 py-0.5 rounded-full text-[10px] tracking-wider uppercase">
                        {getLanguageName(item.language)}
                      </span>
                    )}
                  </p>
                  <p className="text-[11px] text-[#7A6368] mt-1.5 sm:hidden">
                    {formatDate(item.timestamp)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-4 shrink-0 self-center">
                <span className="hidden sm:inline text-xs text-[#7A6368] whitespace-nowrap">
                  {formatDate(item.timestamp)}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(item.docId);
                  }}
                  title="Delete download"
                  className="p-2 text-[#63001E] bg-[#F7DEE3]/55 hover:bg-[#F7DEE3] rounded-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
