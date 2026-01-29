
import React, { useState } from 'react';
import { PERSONAS, EMOTICON_THEMES } from './constants';
import { Persona, GeneratedEmoticon, EmoticonTheme } from './types';
import { generateEmoticonImage, editEmoticonImage } from './services/geminiService';

const App: React.FC = () => {
  const [selectedPersona, setSelectedPersona] = useState<Persona>(PERSONAS[0]);
  const [customSubject, setCustomSubject] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [emoticons, setEmoticons] = useState<GeneratedEmoticon[]>([]);
  const [progress, setProgress] = useState<number>(0);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>('');
  const [currentAction, setCurrentAction] = useState<string>('');

  const handleGenerate = async () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setProgress(0);
    setCurrentAction('준비 중...');
    
    const initialEmoticons: GeneratedEmoticon[] = EMOTICON_THEMES.map(theme => ({
      themeId: theme.id,
      themeName: theme.name,
      imageUrl: '',
      isLoading: true
    }));
    setEmoticons(initialEmoticons);

    for (let i = 0; i < EMOTICON_THEMES.length; i++) {
      const theme = EMOTICON_THEMES[i];
      setCurrentAction(`"${theme.name}" 이모티콘 그리는 중...`);
      
      try {
        // API 할당량 준수를 위해 생성 간격을 5초로 대폭 늘림
        if (i > 0) {
          setCurrentAction('다음 이모티콘을 위해 대기 중 (할당량 조절)...');
          await new Promise(r => setTimeout(r, 5000));
        }
        
        const imageUrl = await generateEmoticonImage(selectedPersona, theme, customSubject);
        setEmoticons(prev => prev.map(item => 
          item.themeId === theme.id ? { ...item, imageUrl, isLoading: false } : item
        ));
      } catch (error: any) {
        console.error(`Failed to generate theme ${theme.name}:`, error);
        setEmoticons(prev => prev.map(item => 
          item.themeId === theme.id ? { ...item, isLoading: false, error: "할당량 초과로 실패" } : item
        ));
      }
      setProgress(((i + 1) / EMOTICON_THEMES.length) * 100);
    }
    setIsGenerating(false);
    setCurrentAction('');
  };

  const handleRetrySingle = async (themeId: number) => {
    const theme = EMOTICON_THEMES.find(t => t.id === themeId);
    if (!theme) return;

    setEmoticons(prev => prev.map(item => 
      item.themeId === themeId ? { ...item, isLoading: true, error: undefined } : item
    ));

    try {
      const imageUrl = await generateEmoticonImage(selectedPersona, theme, customSubject);
      setEmoticons(prev => prev.map(item => 
        item.themeId === themeId ? { ...item, imageUrl, isLoading: false } : item
      ));
    } catch (error) {
      setEmoticons(prev => prev.map(item => 
        item.themeId === themeId ? { ...item, isLoading: false, error: "다시 실패" } : item
      ));
    }
  };

  const handleEditSubmit = async (themeId: number) => {
    const index = emoticons.findIndex(e => e.themeId === themeId);
    if (index === -1 || !emoticons[index].imageUrl) return;

    const original = emoticons[index];
    setEmoticons(prev => prev.map(item => 
      item.themeId === themeId ? { ...item, isLoading: true } : item
    ));
    setEditingId(null);

    try {
      const theme = EMOTICON_THEMES.find(t => t.id === themeId)!;
      const editedUrl = await editEmoticonImage(original.imageUrl, editText, selectedPersona, theme);
      setEmoticons(prev => prev.map(item => 
        item.themeId === themeId ? { ...item, imageUrl: editedUrl, isLoading: false } : item
      ));
    } catch (error) {
      setEmoticons(prev => prev.map(item => 
        item.themeId === themeId ? { ...item, isLoading: false, error: "수정 실패" } : item
      ));
    }
    setEditText('');
  };

  const handleDownload = (imageUrl: string, themeName: string) => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `leejungseop_${selectedPersona.name.split(' ')[0]}_${themeName.toLowerCase()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      <header className="max-w-4xl w-full text-center mb-8 border-b-2 border-stone-300 pb-6">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-2 tracking-tight">이중섭 화풍 이모티콘 생성기</h1>
        <p className="text-stone-700 text-lg">Lee Jung-seop Style Emoticon Creator</p>
        <p className="text-stone-600 mt-2 text-sm italic">거친 선과 한국적 정서의 만남, 당신만의 이모티콘 세트</p>
      </header>

      <main className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <section className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-stone-200">
            <h2 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="bg-stone-900 text-white px-2 py-0.5 rounded text-sm font-mono">1</span> 페르소나 선택
            </h2>
            <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {PERSONAS.map((persona) => (
                <button
                  key={persona.id}
                  onClick={() => !isGenerating && setSelectedPersona(persona)}
                  disabled={isGenerating}
                  className={`text-left p-3 rounded-xl transition-all border-2 ${
                    selectedPersona.id === persona.id
                      ? 'bg-stone-900 text-white border-stone-900 shadow-md'
                      : 'bg-white text-stone-800 border-stone-100 hover:border-stone-300'
                  } ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="font-bold text-sm">{persona.name}</div>
                  <div className={`text-[10px] mt-0.5 ${selectedPersona.id === persona.id ? 'text-stone-300' : 'text-stone-500'}`}>
                    {persona.concept}
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-stone-200">
            <h2 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
              <span className="bg-stone-900 text-white px-2 py-0.5 rounded text-sm font-mono">2</span> 상세 소재 입력
            </h2>
            <textarea
              value={customSubject}
              onChange={(e) => setCustomSubject(e.target.value)}
              placeholder="예: 커피를 마시는 모습, 노트북을 하는 모습 등 (선택 사항)"
              disabled={isGenerating}
              className="w-full h-24 p-4 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder:text-stone-400 focus:ring-2 focus:ring-stone-600 focus:border-transparent focus:outline-none transition-all disabled:opacity-50 shadow-inner resize-none"
            />
          </section>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`w-full py-4 rounded-2xl font-bold text-xl shadow-lg transition-all ${
              isGenerating
                ? 'bg-stone-400 text-white cursor-wait'
                : 'bg-orange-700 hover:bg-orange-800 text-white transform hover:scale-[1.02] active:scale-95'
            }`}
          >
            {isGenerating ? '생성 중 (약 2~3분 소요)...' : '10종 이모티콘 세트 생성'}
          </button>

          {isGenerating && (
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-bold text-stone-600 px-1">
                <span>{currentAction}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-stone-200 h-3 rounded-full overflow-hidden shadow-inner">
                <div
                  className="bg-orange-600 h-full transition-all duration-1000 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-[10px] text-stone-500 italic text-center">API 할당량 조절을 위해 천천히 생성 중입니다.</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-8">
          {emoticons.length > 0 ? (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-black text-stone-900 uppercase tracking-tight">세트: {selectedPersona.name}</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-6">
                {emoticons.map((emo, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl overflow-hidden shadow-md border border-stone-200 flex flex-col group hover:shadow-2xl transition-all relative"
                  >
                    <div className="aspect-square relative bg-stone-100 flex items-center justify-center overflow-hidden">
                      {emo.isLoading ? (
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-8 h-8 border-4 border-stone-200 border-t-orange-600 rounded-full animate-spin"></div>
                          <span className="text-[10px] text-stone-600 font-black uppercase tracking-widest animate-pulse">그리는 중</span>
                        </div>
                      ) : emo.error ? (
                        <div className="flex flex-col items-center justify-center p-4">
                          <div className="text-red-500 text-[10px] font-black text-center uppercase leading-tight mb-3">{emo.error}</div>
                          <button 
                            onClick={() => handleRetrySingle(emo.themeId)}
                            className="text-[10px] bg-stone-800 text-white px-2 py-1 rounded-md font-bold hover:bg-orange-700 transition-colors"
                          >
                            다시 시도
                          </button>
                        </div>
                      ) : (
                        <>
                          <img
                            src={emo.imageUrl}
                            alt={emo.themeName}
                            className="w-full h-full object-cover cursor-pointer hover:scale-110 transition-transform duration-700"
                            onClick={() => handleDownload(emo.imageUrl, emo.themeName)}
                          />
                          <div className="absolute inset-x-0 bottom-0 p-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/60 to-transparent">
                            <button 
                              onClick={() => {
                                setEditingId(emo.themeId);
                                setEditText('');
                              }}
                              className="flex-1 bg-white/90 text-stone-900 py-1 rounded-lg text-[10px] font-bold hover:bg-orange-600 hover:text-white transition-colors"
                            >
                              문구 수정
                            </button>
                            <button 
                              onClick={() => handleDownload(emo.imageUrl, emo.themeName)}
                              className="bg-white/90 text-stone-900 p-1 rounded-lg hover:bg-stone-900 hover:text-white transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                              </svg>
                            </button>
                          </div>
                        </>
                      )}

                      {editingId === emo.themeId && (
                        <div className="absolute inset-0 bg-stone-900/90 backdrop-blur-sm p-4 flex flex-col justify-center items-center z-20">
                          <p className="text-white text-[10px] font-bold mb-2 uppercase tracking-widest">문구 수정</p>
                          <input 
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            placeholder="변경할 문구 입력"
                            className="w-full p-2 rounded-lg bg-white text-stone-900 text-xs font-bold mb-2 outline-none"
                            autoFocus
                            onKeyDown={(e) => e.key === 'Enter' && handleEditSubmit(emo.themeId)}
                          />
                          <div className="flex gap-1 w-full">
                            <button 
                              onClick={() => handleEditSubmit(emo.themeId)}
                              className="flex-1 bg-orange-600 text-white py-1 rounded-lg text-[10px] font-bold"
                            >
                              적용
                            </button>
                            <button 
                              onClick={() => setEditingId(null)}
                              className="flex-1 bg-stone-700 text-white py-1 rounded-lg text-[10px] font-bold"
                            >
                              취소
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-3 bg-stone-50 border-t border-stone-100">
                      <div className="text-xs font-black text-stone-900 uppercase tracking-tighter">{emo.themeName}</div>
                      <div className="text-[10px] text-stone-600 leading-tight mt-0.5 font-medium truncate">
                        {EMOTICON_THEMES.find(t => t.id === emo.themeId)?.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] flex flex-col items-center justify-center bg-white/40 backdrop-blur-md rounded-3xl border-2 border-dashed border-stone-300">
              <div className="bg-stone-200/80 p-10 rounded-full mb-6 text-stone-500">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-stone-900 text-xl font-black">이중섭 화풍 이모티콘 메이커</p>
              <p className="text-stone-600 text-sm mt-3 max-w-md text-center px-6 leading-relaxed">
                생성 버튼을 누르면 10종의 이모티콘을 순차적으로 그려냅니다.<br/>API 안정성을 위해 약 2~3분 정도의 시간이 소요될 수 있습니다.
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="max-w-4xl w-full mt-16 p-8 bg-stone-900 text-stone-300 rounded-3xl text-sm shadow-2xl border border-stone-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center text-white font-black text-xs">JS</div>
          <h3 className="text-orange-500 font-black text-lg uppercase tracking-wider">할당량 초과(429) 해결 방안</h3>
        </div>
        <div className="space-y-3 opacity-90 leading-relaxed text-stone-300">
          <p>이중섭 화풍 이모티콘은 복잡한 유화 질감을 생성하므로 API 부하가 높습니다. 현재 다음과 같은 방어 로직이 적용되어 있습니다:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><b className="text-orange-400">지연 생성:</b> 이미지 간 5초의 간격을 두어 할당량 소모를 억제합니다.</li>
            <li><b className="text-orange-400">지수 백오프:</b> 오류 발생 시 대기 시간을 두 배씩 늘려가며 자동으로 재시도합니다.</li>
            <li><b className="text-orange-400">개별 다시 시도:</b> 특정 이미지가 끝내 실패한 경우 해당 박스의 버튼으로 개별 생성할 수 있습니다.</li>
          </ul>
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0,0,0,0.05); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #57534e; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #292524; }
      `}</style>
    </div>
  );
};

export default App;
