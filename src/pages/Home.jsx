import Hero from '../components/Hero';
import FeaturedProperties from '../components/FeaturedProperties';
import CTA from '../components/CTA';
import { properties } from '../data/properties';

// We'll pass a subset of properties to FeaturedProperties
const featuredList = properties.slice(0, 6);

const Home = () => {
    return (
        <div className="pt-0">
            {/* Hero Section */}
            <Hero />

            {/* Featured Properties Section */}
            {/* Note: FeaturedProperties needs to be updated to accept props or import data itself. 
                 For now proper way is to refactor FeaturedProperties to use the data file.
                 However, since we just created the data file, let's update FeaturedProperties separately 
                 or pass data if we refactor it. For this step, I'll rely on FeaturedProperties self-contained logic 
                 or refactor it to accept data if needed. 
                 Actually, looking at previous code, FeaturedProperties had hardcoded data. 
                 I should assume I will update FeaturedProperties to render the passed data or import it.
             */}
            <FeaturedProperties />

            {/* CTA Section */}
            <CTA />
        </div>
    );
};

export default Home;
