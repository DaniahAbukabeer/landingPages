import GalaxyBackground from "@/app/components/galaxyBackground";
export default function Home() {
  return (
    <div className="">
      <main>
        <div style={{ position: "relative", width: "100%", height: "100vh" }}>
          <GalaxyBackground />
          <h1
            className="text-light bokor"
            style={{
              position: "absolute",
              top: "50%",
              left: "20%",
              transform: "translate(-50%, -50%)",
              zIndex: 2,
              margin: 0,
              fontSize: "60px"
            }}
          >
            Welcome to the Galaxy :3
          </h1>
          
        </div>
        <div className=" -mt-5 z-10 second-component">
          <p className="text-dark bokor">
            This is a sample landing page with a galaxy background and a custom
            navbar.
          </p>
          <p className="text-dark bokor">
            The galaxy background is created using Spline, and the navbar is
            styled with Bootstrap and custom CSS.
          </p>
          <p className="text-dark bokor">
            You can customize the content and styles as per your requirements.
          </p>
        </div>
      </main>
      <footer>
        {/* ...footer content... */}
      </footer>
    </div>
  );
}