import { Canvas } from "@react-three/fiber";
import BorderGlow from "./components/UI/CardWithAnimation";
import { ScrollViewerComponent } from "./components/UI/ScrollViewerComponent";
import SplitText from "./components/UI/SplitText";
import { FaGithub, FaInstagram, FaTiktok } from "react-icons/fa";
import { Scene } from "./components/Scene";

export default function App () {
  return (
    <main className="relative w-full min-h-dvh m-0 p-0">
      
      {/* Contenedor del Background 3D */}
      <div className="fixed top-0 left-0 w-full h-full z-10">
        <Canvas camera={{ fov: 35, position: [0, 0, 8] }}>
          <Scene />
        </Canvas>
      </div>

      {/* Contenido HTML de la página (flota por encima del modelo 3D) */}
      <header className="relative w-full h-screen flex flex-col items-end justify-end z-20">
        <ScrollViewerComponent>
          <div className="w-full flex flex-col items-end justify-end">

            <SplitText
              text="The blood moon"
              className="xl:text-red-600 text-[#370003] text-center text-5xl md:text-8xl"
              delay={50}
              duration={1.25}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />

            <SplitText
              text="The blood moon is being present here"
              className="xl:text-red-600/75 text-[#370003] text-center text-xl md:text-3xl"
              delay={50}
              duration={1.25}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 40 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-100px"
              textAlign="center"
            />
          </div>
        </ScrollViewerComponent>
      </header>


      <section className="h-screen">
        <div className="flex justify-end mr-10 items-center h-full">
          <ScrollViewerComponent isEnd={true}>
            <BorderGlow 
              className="max-w-1/2 h-1/2 p-10"
              glowColor="0 100 50"
              backgroundColor="#000000"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={3.0}
              coneSpread={25}
              animated={true}
              colors={['#ff0000', '#ff0000', '#ff0000']}
              fillOpacity={0.5}
            >
              <h2 className="text-xl md:text-2xl lg:text-4xl italic font-bold mb-2 lg:leading-12 xl:mb-0 xl:leading-20">
                  Origins and Meaning of the Blood Moon
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground">
                  The legend of the Blood Moon has appeared in many cultures across history, 
                  often associated with mystery, transformation, and ominous change. A Blood
                  Moon occurs during a total lunar eclipse, when the Earth aligns between 
                  the Sun and the Moon, casting a shadow that gives the Moon a reddish hue.
                  Ancient civilizations, lacking a scientific explanation, interpreted this
                  phenomenon as a sign of divine anger, war, or impending disaster. In 
                  some traditions, it was believed that supernatural forces became stronger 
                  during this time, blurring the line between the physical and spiritual worlds.
              </p>
            </BorderGlow>
          </ScrollViewerComponent>
        </div>
      </section>

      <section className="h-screen">
        <div className="flex justify-start ml-10 items-center h-full">
          <ScrollViewerComponent>
            <BorderGlow 
              className="max-w-1/2 h-1/2 p-10"
              glowColor="0 100 50"
              backgroundColor="#000000"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={3.0}
              coneSpread={25}
              animated={true}
              colors={['#ff0000', '#ff0000', '#ff0000']}
              fillOpacity={0.5}
            >
              <h2 className="text-xl md:text-2xl lg:text-4xl italic font-bold mb-2 lg:leading-12 xl:mb-0 xl:leading-20">
                  Cultural Interpretations and Medieval Fears
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground">
                  In medieval Europe, the Blood Moon was often feared as a harbinger of plague,
                  famine, or conflict. Stories told of creatures that would roam more freely 
                  under its eerie glow—werewolves, spirits, and other dark entities. Meanwhile, 
                  in certain Indigenous cultures, the event held a more symbolic meaning,
                  representing renewal, reflection, or a cosmic balance being restored. Despite
                  the differences, the common thread in these legends is the idea that the Blood
                  Moon signals a moment of powerful change, whether destructive or transformative.
              </p>
            </BorderGlow>
          </ScrollViewerComponent>
        </div>
      </section>

      <section className="h-screen">
        <div className="flex justify-end mr-10 items-center h-full">
          <ScrollViewerComponent isEnd={true}>
            <BorderGlow 
              className="max-w-1/2 h-1/2 p-10"
              glowColor="0 100 50"
              backgroundColor="#000000"
              borderRadius={28}
              glowRadius={40}
              glowIntensity={3.0}
              coneSpread={25}
              animated={true}
              colors={['#ff0000', '#ff0000', '#ff0000']}
              fillOpacity={0.5}
            >
              <h2 className="text-xl md:text-2xl lg:text-4xl italic font-bold mb-2 lg:leading-12 xl:mb-0 xl:leading-20">
                  Modern Symbolism and Lasting Influence
              </h2>
              <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground">
                  In modern times, the Blood Moon continues to capture the imagination of
                  people worldwide, blending scientific understanding with lingering myth.
                  It frequently appears in literature, films, and video games as a symbol
                  of heightened danger or supernatural awakening. While science explains
                  the red color as a result of Earth’s atmosphere scattering sunlight,
                  the legend persists as a reminder of how humans have always sought
                  meaning in the sky. The Blood Moon, therefore, stands at the intersection
                  of fact and folklore, where reality and myth continue to coexist.
              </p>
            </BorderGlow>
          </ScrollViewerComponent>
        </div>
      </section>

      <footer className="h-screen text-white hidden xl:flex">
        <ScrollViewerComponent>
          <div className="w-full h-screen flex justify-between px-20 items-end pb-10">
            <h1 className="text-red-600 text-center text-6xl">Designed by</h1>
            <div className="w-full flex justify-end items-end flex-col gap-3">
              <p className="text-red-600/75 text-center text-6xl">Jero Aguirre</p>
              <div className="flex items-center justify-center gap-3">
                <a href="https://www.instagram.com/jeroaguirre6/" target="_blank" rel="noopener noreferrer">
                  <FaInstagram className="text-2xl text-red-600 cursor-pointer hover:scale-110 transition-all duration-300" />
                </a>
                <a href="https://www.tiktok.com/@jero_ag1" target="_blank" rel="noopener noreferrer">
                  <FaTiktok className="text-2xl text-red-600 cursor-pointer hover:scale-110 transition-all duration-300" />
                </a>
                <a href="https://github.com/ElJero123" target="_blank" rel="noopener noreferrer">
                  <FaGithub className="text-2xl text-red-600 cursor-pointer hover:scale-110 transition-all duration-300" />
                </a>
              </div>
            </div>
          </div>
        </ScrollViewerComponent>
      </footer>

      <footer className="h-screen text-white flex flex-col xl:hidden">
        <ScrollViewerComponent>
          <div className="w-full h-screen flex flex-col gap-10 pb-10 items-center justify-center">
            <h1 className="text-red-600 text-center text-6xl">Designed by</h1>
            <div className="w-full flex justify-center items-center flex-col gap-3">
              <p className="text-red-600/75 text-center text-6xl">Jero Aguirre</p>
              <div className="flex items-center justify-center gap-3">
                <a href="https://www.instagram.com/07_jero/" target="_blank" rel="noopener noreferrer">
                  <FaInstagram className="text-2xl text-red-600 cursor-pointer hover:scale-110 transition-all duration-300" />
                </a>
                <a href="https://www.tiktok.com/@07_jero" target="_blank" rel="noopener noreferrer">
                  <FaTiktok className="text-2xl text-red-600 cursor-pointer hover:scale-110 transition-all duration-300" />
                </a>
                <a href="https://github.com/JeroAguirre" target="_blank" rel="noopener noreferrer">
                  <FaGithub className="text-2xl text-red-600 cursor-pointer hover:scale-110 transition-all duration-300" />
                </a>
              </div>
            </div>
          </div>
        </ScrollViewerComponent>
      </footer>
    </main>
  )
}