'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Field, FieldLabel, FieldError } from '@/components/ui/field'
import { cn } from '@/lib/utils'

const contactSchema = z.object({
	name: z.string().min(2, 'Name must be at least 2 characters'),
	email: z.string().email('Invalid email address'),
	subject: z.string().min(2, 'Subject must be at least 2 characters'),
	enquiryType: z.string().min(1, 'Please select an enquiry type'),
	message: z.string().min(10, 'Message must be at least 10 characters'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactForm() {
	const {
		register,
		handleSubmit,
		setValue,
		watch,
		formState: { errors, isSubmitting },
	} = useForm<ContactFormData>({
		resolver: zodResolver(contactSchema),
		defaultValues: {
			enquiryType: 'Advertising',
		},
	})

	const enquiryType = watch('enquiryType')

	const onSubmit = async (data: ContactFormData) => {
		console.log('Form data:', data)
		// Mock submission
		await new Promise(resolve => setTimeout(resolve, 1000))
		alert('Thank you for your message!')
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{/* NAME */}
				<Field>
					<FieldLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest">
						NAME
					</FieldLabel>
					<Input
						{...register('name')}
						placeholder="Enter your name..."
						className="h-14 rounded-2xl border-gray-200 px-6 text-gray-600 focus:border-black transition-all"
					/>
					{errors.name && <FieldError errors={[errors.name]} />}
				</Field>

				{/* EMAIL ADDRESS */}
				<Field>
					<FieldLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest">
						EMAIL ADDRESS
					</FieldLabel>
					<Input
						{...register('email')}
						placeholder="Your email address..."
						className="h-14 rounded-2xl border-gray-200 px-6 text-gray-600 focus:border-black transition-all"
					/>
					{errors.email && <FieldError errors={[errors.email]} />}
				</Field>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{/* SUBJECT */}
				<Field>
					<FieldLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest">
						SUBJECT
					</FieldLabel>
					<Input
						{...register('subject')}
						placeholder="Enter subject..."
						className="h-14 rounded-2xl border-gray-200 px-6 text-gray-600 focus:border-black transition-all"
					/>
					{errors.subject && <FieldError errors={[errors.subject]} />}
				</Field>

				{/* ENQUIRY TYPE */}
				<Field>
					<FieldLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest">
						ENQUIRY TYPE
					</FieldLabel>
					<Select
						onValueChange={value => setValue('enquiryType', value)}
						defaultValue="Advertising"
					>
						<SelectTrigger className="h-14 rounded-2xl border-gray-200 px-6 text-gray-600 focus:border-black transition-all">
							<SelectValue placeholder="Select type" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="Advertising">Advertising</SelectItem>
							<SelectItem value="Support">Support</SelectItem>
							<SelectItem value="Feedback">Feedback</SelectItem>
						</SelectContent>
					</Select>
					{errors.enquiryType && <FieldError errors={[errors.enquiryType]} />}
				</Field>
			</div>

			{/* MESSAGES */}
			<Field>
				<FieldLabel className="text-xs font-bold text-gray-400 uppercase tracking-widest">
					MESSAGES
				</FieldLabel>
				<Textarea
					{...register('message')}
					placeholder="Enter your messages..."
					className="min-h-[200px] rounded-3xl border-gray-200 px-6 py-4 text-gray-600 focus:border-black transition-all resize-none"
				/>
				{errors.message && <FieldError errors={[errors.message]} />}
			</Field>

			<div className="pt-4">
				<Button
					type="submit"
					disabled={isSubmitting}
					className="bg-black text-white px-12 py-7 rounded-2xl font-bold text-base hover:bg-gray-800 transition-all"
				>
					{isSubmitting ? 'Submitting...' : 'Submit'}
				</Button>
			</div>
		</form>
	)
}
