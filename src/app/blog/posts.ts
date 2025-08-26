export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  authorImageUrl: string;
  date: string;
  content: string;
  tags: string[];
}

export const posts: Post[] = [
  {
    slug: 'reduce-your-carbon-footprint-at-home',
    title: '10 Simple Ways to Reduce Your Carbon Footprint at Home',
    excerpt: 'Living sustainably doesn\'t have to be complicated. Discover ten easy and effective tips to lower your environmental impact right from the comfort of your home, from saving energy to reducing waste.',
    imageUrl: 'https://picsum.photos/1200/800?random=4',
    author: 'Jane Doe',
    authorImageUrl: 'https://picsum.photos/200/200?random=1',
    date: 'October 26, 2023',
    tags: ['Home', 'Energy', 'Lifestyle'],
    content: `
      <p>Living sustainably can seem like a daunting task, but it all starts with small, manageable changes in our daily routines. Your home is the perfect place to begin your journey towards a lower carbon footprint. Here are ten simple yet powerful ways to make a difference:</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">1. Switch to LED Lighting</h3>
      <p>LED bulbs use up to 85% less energy than incandescent bulbs and last up to 25 times longer. Making this switch is a bright idea for both the planet and your wallet.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">2. Unplug Electronics When Not in Use</h3>
      <p>Many electronics, often called "energy vampires," continue to draw power even when they're turned off. Unplug chargers, coffee makers, and other appliances, or use a power strip to easily turn them all off at once.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">3. Master the Art of Composting</h3>
      <p>Food scraps and yard waste that end up in landfills produce methane, a potent greenhouse gas. Composting at home enriches your soil, reduces landfill waste, and cuts down on methane emissions.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">4. Embrace a Plant-Rich Diet</h3>
      <p>Reducing your meat consumption, especially red meat, is one of the most impactful changes you can make. The livestock industry is a major source of greenhouse gases. Try incorporating more plant-based meals into your week.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">5. Reduce, Reuse, Recycle... in That Order</h3>
      <p>Focus on reducing what you consume first. Reuse items whenever possible. Finally, make sure you're recycling correctly according to your local guidelines. This hierarchy minimizes waste and conserves resources.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">6. Be Mindful of Water Usage</h3>
      <p>It takes a lot of energy to heat and treat water. Take shorter showers, fix leaky faucets, and only run full loads in your dishwasher and washing machine to conserve this precious resource.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">7. Adjust Your Thermostat</h3>
      <p>Lowering your thermostat by just a few degrees in the winter and raising it in the summer can lead to significant energy savings. A programmable thermostat can automate this for you.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">8. Choose Eco-Friendly Cleaning Products</h3>
      <p>Many conventional cleaning products contain harsh chemicals that are bad for the environment and your health. Opt for green cleaners or make your own using simple ingredients like vinegar and baking soda.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">9. Line-Dry Your Clothes</h3>
      <p>Clothes dryers are one of the most energy-intensive appliances in the home. Whenever possible, hang your clothes out to dry. Your clothes will last longer, and you'll save a significant amount of energy.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">10. Support Local and Seasonal Food</h3>
      <p>Buying food that is grown locally and in season reduces the carbon emissions associated with transportation and storage. Visit a local farmers' market to get fresh produce and support your community.</p>

      <p class="mt-8">By incorporating these habits into your life, you're not just reducing your own footprint; you're contributing to a larger movement of conscious consumption that benefits everyone. Start with one or two and build from there!</p>
    `,
  },
  {
    slug: 'sustainable-travel-guide',
    title: 'The Ultimate Guide to Sustainable Travel',
    excerpt: 'Explore the world without leaving a trace. Our guide provides actionable tips for eco-friendly travel, from packing light and choosing green accommodations to supporting local economies.',
    imageUrl: 'https://picsum.photos/1200/800?random=5',
    author: 'John Smith',
    authorImageUrl: 'https://picsum.photos/200/200?random=2',
    date: 'November 5, 2023',
    tags: ['Travel', 'Eco-Friendly', 'Lifestyle'],
    content: `
      <p>Travel has the power to broaden our horizons, but it can also have a significant environmental impact. The good news is that with a little planning, you can explore our beautiful planet responsibly. Here's how to become a more sustainable traveler:</p>
      
      <h3 class="text-2xl font-bold mt-8 mb-4">1. Pack Light and Smart</h3>
      <p>The heavier your luggage, the more fuel an airplane needs to burn. Pack only what you need. A lighter bag means a lighter carbon footprint for your flight. Also, pack a reusable water bottle, coffee cup, and shopping bag to avoid single-use plastics on your trip.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">2. Choose Your Transportation Wisely</h3>
      <p>Flying has the highest carbon footprint per mile. When possible, opt for trains or buses. If you must fly, choose direct flights, as takeoffs and landings use the most fuel. At your destination, explore on foot, by bike, or using public transport.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">3. Stay in Green Accommodations</h3>
      <p>Look for hotels and lodges that have sustainability certifications or clearly stated eco-friendly practices. This can include using renewable energy, conserving water, and sourcing food locally. Many booking sites now allow you to filter for these properties.</p>
      
      <h3 class="text-2xl font-bold mt-8 mb-4">4. Eat and Shop Local</h3>
      <p>Support the local economy by dining at locally-owned restaurants that serve regional cuisine and shopping for souvenirs from local artisans. This not only gives you a more authentic experience but also ensures your money benefits the community directly.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">5. Respect Wildlife and Natural Habitats</h3>
      <p>Never feed or touch wild animals. Keep a safe distance and observe them in their natural environment. Stick to marked trails when hiking to avoid disturbing delicate ecosystems. Choose ethical tour operators that prioritize animal welfare.</p>

      <p class="mt-8">Sustainable travel is about making conscious choices that protect the environment, respect local cultures, and support local economies. Happy and responsible travels!</p>
    `,
  },
  {
    slug: 'understanding-your-sustainability-score',
    title: 'Decoding Your Score: What Your Green Shield Numbers Mean',
    excerpt: 'Your sustainability score is more than just a number. This post breaks down the different components of your score, explaining how areas like diet, travel, and energy contribute to your overall impact.',
    imageUrl: 'https://picsum.photos/1200/800?random=6',
    author: 'Emily White',
    authorImageUrl: 'https://picsum.photos/200/200?random=3',
    date: 'November 18, 2023',
    tags: ['Green Shield', 'Data', 'Impact'],
    content: `
      <p>At Green Shield, we believe that what gets measured gets managed. Your sustainability score is a personalized tool designed to help you understand your environmental impact. But what exactly goes into that number? Let's break it down.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">The Three Pillars of Your Score</h3>
      <p>Your score is primarily calculated based on three key areas of your life:</p>
      
      <ul class="list-disc pl-6 space-y-2 mt-4">
        <li><strong>Energy Consumption:</strong> This looks at your electricity usage at home, the type of energy your provider uses, and your heating and cooling habits.</li>
        <li><strong>Travel Footprint:</strong> This category analyzes how you get around. It considers your daily commute, how often you fly, and the type of vehicle you use.</li>
        <li><strong>Diet Choices:</strong> Food production has a major environmental impact. This component evaluates the carbon footprint of your diet, with a focus on meat and dairy consumption.</li>
      </ul>

      <h3 class="text-2xl font-bold mt-8 mb-4">How We Calculate It</h3>
      <p>We use established data from reputable sources like the Environmental Protection Agency (EPA) and academic studies to convert your lifestyle choices into an estimated carbon footprint (measured in tons of CO2 equivalent per year). We then translate this complex data into a simple, intuitive score from 0 to 100.</p>
      
      <p class="mt-4">A higher score indicates a more sustainable lifestyle with a lower carbon footprint. The dashboard's pie chart shows you which of the three pillars contributes most to your impact, helping you identify the best areas for improvement.</p>

      <h3 class="text-2xl font-bold mt-8 mb-4">Using Your Score for Good</h3>
      <p>Think of your score not as a grade, but as a guide. It's a starting point for your sustainability journey. Use it to set personal goals, experiment with our AI-powered tips, and track your progress over time. Every point you gain represents a real-world reduction in your environmental impact.</p>
    `,
  },
];

export const getPostBySlug = (slug: string) => {
  return posts.find((post) => post.slug === slug);
};
