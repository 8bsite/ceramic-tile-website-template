import MakerTool from '@/components/ui/MakerTool';

/** maker: a tile designer: pick frame glaze, core glaze, inlay and size, see a 5 by 5 floor and a live price per square metre */
export default function Maker() {
  return (
    <section id="maker" data-8b-section="maker" aria-labelledby="maker-title">
      <div className="mk-head">
        <h2 className="m-text-2" id="maker-title" data-8b-motion="step">Design your own tile.</h2>
        <p className="m-text-3">Choose the frame, the core and how much of the core shows. The floor is laid with your tile as you choose.</p>
      </div>
      <MakerTool />
    </section>
  );
}
