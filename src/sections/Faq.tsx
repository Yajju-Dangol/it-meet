import { FaqDrawer } from '@/components/ui/faq-drawer'

function Faq() {
  return (
    <section id="faq" className="border-b border-white/10 py-24 [content-visibility:auto] [contain-intrinsic-size:auto_820px]">
      <div className="mx-auto max-w-6xl px-6">
        {/* The drawer carries its own head (label, title, lead) on the left. */}
        <FaqDrawer finish="aluminium" />
      </div>
    </section>
  )
}

export default Faq
