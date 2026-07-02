export default function FloatingBackground() {
  return (
    <>
      <div className="fixed inset-0 bg-[#090909] -z-50" />

      <div className="fixed inset-0 -z-40 opacity-50">

        <div className="absolute -top-52 -left-52 h-[700px] w-[700px] rounded-full bg-[#22334D] blur-[180px] animate-pulse"/>

        <div
          className="absolute right-[-250px] top-[150px] h-[650px] w-[650px] rounded-full bg-[#4E3D29] blur-[180px]"
          style={{
            animation:"pulse 8s infinite"
          }}
        />

        <div
          className="absolute bottom-[-250px] left-[25%] h-[700px] w-[700px] rounded-full bg-[#1A2733] blur-[220px]"
          style={{
            animation:"pulse 10s infinite"
          }}
        />

      </div>

      <div
        className="fixed inset-0 opacity-[0.035] -z-30"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')"
        }}
      />
    </>
  );
}