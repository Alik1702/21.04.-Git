'use client'

import { Btn } from '@/components/custom/Btn'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
const schema = z.object({
	email: z.string().email(),
})

type shcemaType = z.infer<typeof schema>

export default function SubscribeForm() {
	const form = useForm({
		resolver: zodResolver(schema),
	})

   function onSubmit(data: shcemaType) {
      console.log(data);
   }

	return (
		<form className="relative max-w-[480px]  mx-auto" onSubmit={form.handleSubmit(onSubmit)}>
			<label className="w-full">
				<input {...form.register('email')}
					className=" pr-[180px] pl-8  w-full h-20 rounded-[24px] placeholder:font-medium placeholder:text-sm placeholder:text-black/40 bg-white  "
					type="email"
					placeholder="Enter your email"
				/>
            {form.formState.errors.email && (
				<p className="text-red-500 text-sm mt-1">Please enter a valid email address.</p>
			)}
			</label>
			<Btn
				className="absolute right-2.5 top-1/2  -translate-y-1/2 width-[160px] height-[60px]"
				type="submit"
				text="Subscribe"
			/>
		</form>
	)
}
