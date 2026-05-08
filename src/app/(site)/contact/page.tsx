import BigTitle from '@/components/custom/BigTitle'
import Subscribe from '@/components/Global/Subscribe/Subscribe'
import Adwavnced from '@/components/pages/home/Adwanced/Adwanced'
import ContactForm from '@/components/pages/contact/ContactForm'
import Image from 'next/image'

export default function ContactPage() {
	return (
		<main className="container mx-auto px-4 py-10">
			<BigTitle text="Contact us" className="text-center mb-16 text-5xl font-bold" />

			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
				{/* Chef Image Column */}
				<div className="lg:col-span-4 relative rounded-3xl overflow-hidden bg-gradient-to-b from-[#E7FAFE] to-white aspect-[4/5] flex items-end justify-center">
					<Image
						src="/chef.png"
						alt="Chef"
						width={400}
						height={500}
						className="object-contain"
					/>
				</div>

				{/* Form Column */}
				<div className="lg:col-span-8">
					<ContactForm />
				</div>
			</div>

			<Subscribe />
			<Adwavnced />
		</main>
	)
}
