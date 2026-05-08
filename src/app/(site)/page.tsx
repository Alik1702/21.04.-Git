import Subscribe from '@/components/Global/Subscribe/Subscribe'
import Adwavnced from '@/components/pages/home/Adwanced/Adwanced'
import Categories from '@/components/pages/home/Categories/Categories'
import { Hero } from '@/components/pages/home/Hero/Hero'
import Insta from '@/components/pages/home/Insta/Insta'
import More from '@/components/pages/home/More/More'
import Recipes from '@/components/pages/home/Recipes/Recipes'

export default function Home() {
	return (
		<main>
			<Hero />
			<Categories />
			<Recipes />
			<More />
			<Insta />
			<Adwavnced />
			<Subscribe />
		</main>
	)
}
