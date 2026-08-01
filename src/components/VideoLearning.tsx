import React, { useEffect, useState } from 'react';
import { VideoLesson } from '../types';
import { useAppState } from '../StateContext';
import { Play, Search, BookOpen, Clock, User, CheckCircle2, Bookmark, Share2, MessageCircle, Sparkles, X, Tv } from 'lucide-react';

export const VideoLearning: React.FC = () => {
  const { videos } = useAppState();
  
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedLevel, setSelectedLevel] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeVideo, setActiveVideo] = useState<VideoLesson | null>(null);
  
  // Track completed videos by student locally
  const [completedVideos, setCompletedVideos] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('delta_aqsa_completed_videos');
    if (!saved) return;

    try {
      setCompletedVideos(JSON.parse(saved));
    } catch {
      localStorage.removeItem('delta_aqsa_completed_videos');
    }
  }, []);

  const toggleCompleted = (id: string) => {
    setCompletedVideos(prev => {
      const updated = prev.includes(id) ? prev.filter(vId => vId !== id) : [...prev, id];
      localStorage.setItem('delta_aqsa_completed_videos', JSON.stringify(updated));
      return updated;
    });
  };

  const categories = [
    'Semua',
    'Iqra & Asas',
    'Tajwid & Makhraj',
    'Tahsin Al-Quran',
    'Hafazan & Surah',
    'Bimbingan Solat'
  ];

  const filteredVideos = videos.filter(v => {
    const matchesCategory = selectedCategory === 'Semua' || v.category === selectedCategory;
    const matchesLevel = selectedLevel === 'Semua' || v.level === selectedLevel;
    const matchesSearch = 
      v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (v.surahReference && v.surahReference.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesLevel && matchesSearch;
  });

  // Convert youtube watch URL or short link to embed format
  const getEmbedUrl = (url: string) => {
    if (!url) return 'https://www.youtube.com/embed/dQw4w9WgXcQ';
    if (url.includes('youtube.com/embed/')) return url;
    if (url.includes('watch?v=')) {
      const videoId = url.split('watch?v=')[1]?.split('&')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  return (
    <section id="e-pembelajaran" className="py-20 bg-[#FDFCF9] border-t border-emerald-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 bg-emerald-900/10 text-emerald-900 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Tv className="w-4 h-4 text-emerald-900" />
            <span>Pustaka Video Online Pelajar</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
            Video Pembelajaran Al-Quran & Tajwid
          </h2>
          
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Akses rakaman kelas, panduan sebutan makhraj, tajwid bergambar dan hafazan daripada tenaga pengajar pakar DELTA AQSA untuk pembelajaran kendiri online.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-6 mb-10">
          
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari tajuk video, tajwid, surah atau ustaz..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-2xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-emerald-800 transition-colors"
              />
            </div>

            {/* Level Selector */}
            <div className="flex items-center gap-3 w-full lg:w-auto justify-end">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 whitespace-nowrap">Tahap Bacaan:</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="bg-stone-50 border border-stone-200 text-slate-800 text-xs font-semibold rounded-2xl px-4 py-2.5 focus:outline-none focus:border-emerald-800 cursor-pointer"
              >
                <option value="Semua">Semua Tahap</option>
                <option value="Asas">Asas</option>
                <option value="Pertengahan">Pertengahan</option>
                <option value="Lanjutan">Lanjutan</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-900 text-amber-400 shadow-sm'
                      : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

        </div>

        {/* Video Grid */}
        {filteredVideos.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-stone-300 p-8 space-y-3">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800 font-serif">Tiada Video Ditemui</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Tiada video pembelajaran padan dengan carian atau kategori yang dipilih. Sila pilih kategori lain atau padamkan perkataan carian.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredVideos.map((video) => {
              const isDone = completedVideos.includes(video.id);

              return (
                <div
                  key={video.id}
                  className="bg-white rounded-3xl border border-stone-200/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Embedded Player or Preview Banner */}
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    <iframe
                      src={getEmbedUrl(video.youtubeUrl)}
                      title={video.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>

                    {/* Category Badge overlay */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-emerald-950/90 backdrop-blur-md text-amber-400 font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md border border-emerald-800/50">
                        {video.category}
                      </span>
                    </div>

                    {/* Duration badge */}
                    <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-mono px-2 py-0.5 rounded flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span>{video.duration}</span>
                    </div>
                  </div>

                  {/* Card Details Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-emerald-900" />
                          <span>{video.instructor}</span>
                        </span>
                        <span className="bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded text-[10px]">
                          Tahap: {video.level}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-slate-900 text-base group-hover:text-emerald-900 transition-colors line-clamp-2">
                        {video.title}
                      </h3>

                      {video.surahReference && (
                        <div className="text-[11px] text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-900/10 inline-block">
                          📖 {video.surahReference}
                        </div>
                      )}

                      <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                        {video.description}
                      </p>
                    </div>

                    {/* Action Bar */}
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                      <button
                        onClick={() => toggleCompleted(video.id)}
                        className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                          isDone 
                            ? 'bg-emerald-100 text-emerald-900' 
                            : 'bg-stone-100 text-slate-600 hover:bg-stone-200'
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 ${isDone ? 'text-emerald-900' : 'text-slate-400'}`} />
                        <span>{isDone ? 'Selesai Tonton' : 'Tanda Selesai'}</span>
                      </button>

                      <button
                        onClick={() => setActiveVideo(video)}
                        className="bg-emerald-900 hover:bg-emerald-800 text-amber-400 font-bold text-xs px-4 py-1.5 rounded-full flex items-center gap-1 transition-colors cursor-pointer shadow-sm"
                      >
                        <Play className="w-3.5 h-3.5 fill-amber-400" />
                        <span>Buka Modal</span>
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Active Video Focus Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden border border-stone-200 max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-slate-950 text-white flex justify-between items-center border-b border-slate-800">
              <div>
                <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">
                  {activeVideo.category} • Tahap: {activeVideo.level}
                </span>
                <h3 className="font-serif font-bold text-base sm:text-xl text-white">{activeVideo.title}</h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="text-slate-400 hover:text-white p-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Box */}
            <div className="bg-slate-950 aspect-video w-full">
              <iframe
                src={getEmbedUrl(activeVideo.youtubeUrl)}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Video Info & Student Notes */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1 text-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200 text-xs">
                <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-emerald-800" />
                  Pengajar: <strong className="text-slate-900">{activeVideo.instructor}</strong>
                </span>
                <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  Masa: <strong className="text-slate-900">{activeVideo.duration} Minit</strong>
                </span>
                {activeVideo.surahReference && (
                  <span className="font-semibold text-emerald-900 bg-emerald-50 border border-emerald-900/10 px-3 py-1 rounded-full">
                    📖 Rujukan: {activeVideo.surahReference}
                  </span>
                )}
              </div>

              <div>
                <h4 className="font-serif font-bold text-slate-900 text-base mb-1">Penerangan Ringkas Pelajaran</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{activeVideo.description}</p>
              </div>

              {activeVideo.notes && (
                <div className="bg-amber-50/70 border border-amber-200/80 p-4 rounded-2xl space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-900 font-bold text-xs">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Nota Ringkas Ustaz/Ustazah:</span>
                  </div>
                  <p className="text-xs text-amber-950 leading-relaxed font-sans">{activeVideo.notes}</p>
                </div>
              )}

              {/* Action buttons inside modal */}
              <div className="pt-2 flex flex-col sm:flex-row justify-between items-center gap-3">
                <button
                  onClick={() => toggleCompleted(activeVideo.id)}
                  className={`w-full sm:w-auto px-5 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    completedVideos.includes(activeVideo.id)
                      ? 'bg-emerald-900 text-white'
                      : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {completedVideos.includes(activeVideo.id) ? 'Selesai Pelajaran Ini ✓' : 'Tanda Selesai Pelajaran'}
                  </span>
                </button>

                <a
                  href={`https://wa.me/60123456789?text=${encodeURIComponent(`Assalamualaikum Ustaz, saya mempunyai soalan mengenai video pembelajaran: ${activeVideo.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-emerald-800 hover:bg-emerald-900 text-white font-bold px-5 py-2.5 rounded-full text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md"
                >
                  <MessageCircle className="w-4 h-4 text-amber-400" />
                  <span>Tanya Soalan Ke WhatsApp Ustaz</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
