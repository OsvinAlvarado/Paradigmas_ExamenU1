import { GameBadge } from "./presentation/components/Games/GameBadge"
import { GameCard } from "./presentation/components/Games/GameCard"
import { Navbar } from "./presentation/components/layout/Navbar"
import { CatalogPage } from "./presentation/pages/catalog/CatalogPage"

export const App = () => {
  return (
    <div>
      <Navbar />
      <GameCard tittle="GTA 5" genre="Mundo Abierto" price={59.99} available={true} />
      <GameCard tittle="PUBG" genre="Battle Royale" price={15.99} available={false} />
      <GameCard tittle="World Of Tanks" genre="Tanks" price={5.45} available={true} />
      <GameBadge label="" />
      <CatalogPage />
    </div> 
    
  )
}