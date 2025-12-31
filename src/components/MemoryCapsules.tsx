import { useState } from 'react';
import { Gift, Sparkles, Heart } from 'lucide-react';

interface Capsule {
  id: number;
  title: string;
  tease: string;
  message: string;
}

const capsules: Capsule[] = [
  { id: 1, title: "Why you're special", tease: "This one knows things 👀", message: "You make people feel comfortable without even trying." },
  { id: 2, title: "A silly truth", tease: "Don’t blame me for this 😌", message: "You turn boring moments into inside jokes." },
  { id: 3, title: "For 2026", tease: "No spoilers, but… ✨", message: "Things will quietly fall into place for you." },
  { id: 4, title: "Secret compliment", tease: "Unlock at your own risk 🔐", message: "Your smile changes the room. Subtle, but real." },
  { id: 5, title: "Low-key flex", tease: "Not everyone has this 😏", message: "You stay calm where most people panic." },
  { id: 6, title: "Unsaid truth", tease: "Nobody tells you this enough", message: "Your presence alone reassures people." },
  { id: 7, title: "Funny observation", tease: "Don’t overthink this 😆", message: "You pretend not to care, but you care deeply." },
  { id: 8, title: "Soft power", tease: "Quiet, but effective", message: "You influence people without forcing anything." },
  { id: 9, title: "Rare quality", tease: "Hard to explain, easy to feel", message: "You listen with intent, not obligation." },
  { id: 10, title: "Unexpected strength", tease: "Looks gentle, is strong", message: "You bounce back without making noise about it." },
  { id: 11, title: "A quiet win", tease: "This matters more than you think", message: "You’re consistent — even on hard days." },
  { id: 12, title: "Small wish", tease: "Keeping it simple ✨", message: "May this year feel lighter for you." },
  { id: 13, title: "Tiny reminder", tease: "Read this twice", message: "You’re allowed to take things slow." },
  { id: 14, title: "Final note", tease: "No drama here", message: "You’re doing better than you realise." }
];

const MemoryCapsules = () => {
  const [openedId, setOpenedId] = useState<number | null>(null);
  const [armedId, setArmedId] = useState<number | null>(null);

  const onTap = (id: number) => {
    if (openedId === id) {
      setOpenedId(null);
      setArmedId(null);
      return;
    }
    if (armedId !== id) {
      setArmedId(id);
      return;
    }
    setOpenedId(id);
  };

  return (
    <section className="py-32 px-4">
      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl md:text-5xl text-gradient-gold mb-4">
          ✉️ Letters for You
        </h2>
        <p className="text-muted-foreground mb-16">
          Double tap. Watch it open.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-24">
          {capsules.map((c) => {
            const armed = armedId === c.id && openedId !== c.id;
            const open = openedId === c.id;

            return (
              <div key={c.id} className="relative envelope-container">
                <div
                  onClick={() => onTap(c.id)}
                  className={`glass-card rounded-3xl p-10 min-h-[240px]
                    flex flex-col items-center justify-center
                    cursor-pointer transition-all duration-300
                    hover:shadow-xl
                    ${armed ? 'shake' : ''}`}
                >
                  <Gift className="w-7 h-7 text-gold mb-4" />
                  <h3 className="text-xl font-semibold mb-2">
                    {c.title}
                  </h3>

                  {!open && !armed && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Sparkles className="w-4 h-4" />
                      <span>Double tap</span>
                    </div>
                  )}

                  {armed && !open && (
                    <div className="text-sm text-muted-foreground fade-in">
                      {c.tease}
                    </div>
                  )}
                </div>

                {open && (
                  <div className="envelope">
                    <div className="envelope-flap" />
                    <div className="letter slide-letter">
                      <p className="letter-text">
                        {c.message}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-24 flex items-center justify-center gap-2 text-pink">
          <Heart className="w-5 h-5" />
          <span className="text-sm">
            Some things are meant for one person.
          </span>
        </div>

      </div>
    </section>
  );
};

export default MemoryCapsules;
