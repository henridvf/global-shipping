
export default async function Home() {
  const res = await fetch('https://api.maersk.com/track-and-trace-private/events');
  const data = await res.json();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center">
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    </div>
  )
}
