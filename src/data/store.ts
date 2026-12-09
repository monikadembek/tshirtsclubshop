// Everything about the store that is not a product lives here: name, contact, policies.
// Write policies as plainly and specifically as you would answer a customer by email.

const etsyShop = 'https://www.etsy.com/uk/shop/TshirtsClubShop';

export const store = {
	name: 'Tshirts Club Shop',
	// Short name for the header wordmark.
	short: 'Tshirts Club',
	tagline: 'Original graphic tees, designed by two sisters.',
	description:
		'Tshirts Club is run by two sisters: Monika draws every design, Marta looks after every customer. Our tees are printed to order on soft, 100% cotton Comfort Colors shirts and sold through our Etsy shop.',
	// The Etsy shop. Every Buy button goes to a listing in it.
	etsyShop,
	// Where customers write to us. Etsy messages keep the conversation with the order.
	contactUrl: `${etsyShop}#about`,
	email: 'tshirtsclub.contact@gmail.com',
	location: 'Made to order with Printify, sold on Etsy',
	// Shown on the contact page. Leave empty to hide.
	hours: 'Marta answers every message, by email or through Etsy.',
	currency: 'GBP',
	// How checkout works, in one line. Shown under every Buy button and on the delivery page.
	checkout: 'The button opens this design on Etsy, where you choose your size and colour, add any personalisation and pay securely. Etsy shows the delivery cost and arrival date before you pay.',
	locale: 'en-GB',
	// Categories in the order the shop shows them. `id` must match `category:` in product files.
	categories: [
		{ id: 'running', label: 'Running' },
		{ id: 'cats', label: 'Cat lovers' },
		{ id: 'dogs', label: 'Dog lovers' },
		{ id: 'books', label: 'Book lovers' },
		{ id: 'outdoors', label: 'Fishing and birds' },
		{ id: 'funny', label: 'Funny and sarcastic' },
		{ id: 'personalised', label: 'Personalised' },
	],
	nav: [
		{ label: 'Shop', href: '/shop/' },
		{ label: 'About', href: '/about/' },
		{ label: 'Delivery and returns', href: '/shipping/' },
		{ label: 'Contact', href: '/contact/' },
	],
};

// Delivery and returns. Rendered on /shipping/.
// Taken from the shop policies and FAQ on Etsy. Keep the two in step.
export const policies: { heading: string; text: string }[] = [
	{
		heading: 'Made to order',
		text: 'Every item is printed or embroidered after you order it, by our production partner Printify. Each Etsy listing shows the estimated arrival date for your address before you pay.',
	},
	{
		heading: 'Delivery',
		text: 'The delivery cost and estimated arrival date for your country are shown on the Etsy listing and at Etsy checkout. We do not promise delivery dates beyond what Etsy shows.',
	},
	{
		heading: 'Customs and import taxes',
		text: 'For US deliveries, Etsy includes import duties and fees in the checkout price. Buyers outside the US may need to pay these fees on delivery. Message us on Etsy to confirm how these fees will be paid for your order. We are not responsible for customs-related delays.',
	},
	{
		heading: 'Returns and exchanges',
		text: 'Because every item is made to order in the size and colour you choose, we cannot accept returns or exchanges. If your item arrives with a defect, message us on Etsy and we will put it right.',
	},
	{
		heading: 'Cancellations',
		text: 'You can cancel an order within 2 hours of purchase. Request it through Etsy.',
	},
	{
		heading: 'Personalisation',
		text: 'Add your text in the personalisation box on the Etsy listing. We print exactly what you type, so check spelling carefully: we are not responsible for spelling mistakes in personalisation. For a change to a design, message us on Etsy before you order and we will send you a link if it is possible.',
	},
	{
		heading: 'Fabric and sizing',
		text: 'Most of our tees are Comfort Colors 1717: garment-dyed, heavyweight 6.1 oz/yd² (206.8 g/m²), relaxed fit, pre-shrunk 100% ring-spun US cotton. Each listing names the fabric used and has a size chart with measurements.',
	},
	{
		heading: 'Payment',
		text: 'Payment is handled by Etsy. Etsy accepts cards and other secure options, including Etsy Gift Cards and Etsy Credits. Etsy keeps your payment information secure; we never receive your card details.',
	},
];
