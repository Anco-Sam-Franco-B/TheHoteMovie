import { useMovieStore } from "../store/useMovieStore";

const LANGUAGES = [
  { label: "English (US)", value: "en-US" },
  { label: "French", value: "fr-FR" },
  { label: "Spanish", value: "es-ES" },
  { label: "Japanese", value: "ja-JP" },
  { label: "Korean", value: "ko-KR" },
];

function LanguageSelect() {
  const { language, setLanguage, fetchTrending } = useMovieStore();

  const handleChange = (e) => {
    const lang = e.target.value;
    setLanguage(lang);
    fetchTrending("day");
  };

  return (
    <select
      value={language}
      onChange={handleChange}
      className="bg-slate-800 text-white px-4 py-1 rounded-lg border border-slate-700"
    >
      {LANGUAGES.map((l) => (
        <option key={l.value} value={l.value}>
          {l.label}
        </option>
      ))}
    </select>
  );
}

export default LanguageSelect;