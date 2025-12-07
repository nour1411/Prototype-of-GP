export default function FeatureCard({  title, description }) {
  return (
    <div className="flex flex-col items-center text-center p-6">
      
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
