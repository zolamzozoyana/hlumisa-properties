import DescriptionGeneratorForm from './components/DescriptionGeneratorForm';

export default function GenerateDescriptionPage() {
  return (
    <div className="container py-12 sm:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold font-headline">
            AI Property Description Generator
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Fill in the details below, and our AI will craft a unique and compelling description for your property listing.
          </p>
        </div>
        <DescriptionGeneratorForm />
      </div>
    </div>
  );
}
