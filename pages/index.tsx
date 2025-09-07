export default function Home() {
  return (
    <main className="p-10 font-sans">
      <h1 className="text-4xl font-bold mb-4">Синергократия</h1>
      <p className="mb-6">Гармония человека и ИИ в устойчивом мире без войн</p>
      <nav className="space-x-4">
        <a className="text-blue-600 hover:underline" href="/politics">Политика</a>
        <a className="text-blue-600 hover:underline" href="/economy">Экономика</a>
        <a className="text-blue-600 hover:underline" href="/peace">Мир</a>
        <a className="text-blue-600 hover:underline" href="/ai">ИИ</a>
        <a className="text-blue-600 hover:underline" href="/education">Образование</a>
        <a className="text-blue-600 hover:underline" href="/values">Ценности</a>
      </nav>
    </main>
  );
}