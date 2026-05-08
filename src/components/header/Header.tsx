import { Logo } from '../custom/Logo'
import Menu from '../custom/Menu'
import Socials from '../custom/Socials'
import { ThemeToggle } from '../theme-toggle'

export default function Header() {
   return (
      <header className={`py-10 border-b border-border`}>
         <div className="container">
            <nav className={`flex items-center justify-between gap-4`}>
               <Logo />
               <Menu hideHome={true} />
               <div className="flex items-center gap-6">
                  <Socials />
                  <ThemeToggle />
               </div>
            </nav>
         </div>
      </header>
   )
}