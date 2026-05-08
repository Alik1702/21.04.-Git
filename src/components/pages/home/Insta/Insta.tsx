import { Btn } from '@/components/custom/Btn'
import Text from '@/components/custom/Text'
import Title from '@/components/custom/Title'
import Image from 'next/image'

export default function Section() {
	return (
		<section className="py-20 bg-linear-to-b from-transparent to-custom-blue  ">
			<div className="container">
				<header className="text-center flex gap-6 items-center flex-col mb-20">
					<Title text="Check out @foodieland on Instagram" />
					<Text text=" Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." />
				</header>

				<div className="gap-10 flex justify-center mb-20">
					{[1, 2, 3, 4].map(item => (
						<div key={item}>
							{' '}
							<Image
								src={`/insta/Post ${item}.jpg`}
								alt={`Insta ${item}`}
								className=""
								width={290}
								height={445}
							/>{' '}
						</div>
					))}
				</div>

				<Btn
					className="max-w-57.5 w-full mx-auto px-8 "
					text="Visit Our Instagram"
					as="Link"
					href="https://www.instagram.com/foodieland/"
					icon="/insta/icon.svg"
				/>
			</div>
		</section>
	)
}
