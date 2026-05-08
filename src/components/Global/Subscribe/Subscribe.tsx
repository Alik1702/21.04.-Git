import Text from '@/components/custom/Text'
import Title from '@/components/custom/Title'
import SubscribeForm from './Subscrive-form'

export default function Subscribe() {
	return (
		<section className='pb-[160px]'> 
			<div className="container py-20 bg-[url('/Subscribe/Bg.jpg')] bg-cover bg-center bg-no-repeat rounded-[60px]">
				<header className="flex flex-col items-center gap-6 text-center mb-16 max-w-[600px] mx-auto">
					<Title text="Deliciousness to your inbox" />
					<Text text="Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim " />
				</header>

				<SubscribeForm />
			</div>
		</section>
	)
}
