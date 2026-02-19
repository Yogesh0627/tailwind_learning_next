import Container from "../components/Container";
import HeroComponent from "../components/HeroComponent";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
  <div className="layout">
    <div className="layout-lines-container">
        <div className="left-line"></div>
        <div className="right-line"></div>
    </div>
    <Container>
      <Navbar/>
      <HeroComponent/>
    </Container>

    <div className="hero-image-container">
      <div className="horizontal-line"></div>
        <img src={"https://cdn.oneesports.gg/cdn-data/2023/06/Anime_OnePiece_Wallpaper_StrawHatPirates_Complete.jpg"} className="hero-image" alt="hero-image" />

    </div>
  </div>
  );
}
