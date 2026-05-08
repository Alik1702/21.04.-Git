import { Btn } from '@/components/custom/Btn'
import Text from '@/components/custom/Text'
import Title from '@/components/custom/Title'
import Image from 'next/image'
import { MoreParallaxWrapper } from '../../../../../public/more/MoreParallax.Wrapper'
import { MoreParallax } from './More-parallax'

export default function More() {
	return (
		<section className="py-40">
			<MoreParallaxWrapper>
				<div className="container flex items-center gap-11">
					<div className=" max-w-132">
						<Title text={'Ever wondered what makes our products so special?'} className="mb-6" />

						<Text
							text={
								'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec suscipit auctor dui, sed efficitur ipsum.'
							}
							className={'mb-18'}
						/>

						<Btn href={'#'} text={'Learn More'} />
					</div>
               <MoreParallax />
				</div>
			</MoreParallaxWrapper>
		</section>
	)
}
