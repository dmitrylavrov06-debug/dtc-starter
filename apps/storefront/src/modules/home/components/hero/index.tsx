import LocalizedClientLink from "@modules/common/components/localized-client-link"

const categories = [
  { title: "Сукні", handle: "dresses", number: "01" },
  { title: "Костюми", handle: "suits", number: "02" },
  { title: "Блузи та сорочки", handle: "blouses-shirts", number: "03" },
  { title: "Джинси та штани", handle: "jeans-trousers", number: "04" },
  { title: "Верхній одяг", handle: "outerwear", number: "05" },
  { title: "Сумки та аксесуари", handle: "accessories", number: "06" },
]

export default function Hero() {
  return (
    <section className="fashion-home">
      <div className="fashion-hero">
        <div className="fashion-hero-copy">
          <p className="fashion-eyebrow">FASHION UA / ЖІНОЧИЙ ОДЯГ</p>
          <h1>Стиль, що<br />відчувається.</h1>
          <p className="fashion-intro">Від повсякденних образів до особливих моментів. Знайдіть речі, які пасують саме вам.</p>
          <LocalizedClientLink className="fashion-cta" href="/store">
            Переглянути каталог <span aria-hidden="true">↗</span>
          </LocalizedClientLink>
        </div>
        <div className="fashion-editorial" aria-hidden="true">
          <span className="fashion-editorial-top">THE ART OF EVERYDAY</span>
          <span className="fashion-monogram">F<span>U</span></span>
          <span className="fashion-editorial-bottom">01 / YOUR STYLE, YOUR STORY</span>
        </div>
      </div>
      <div className="fashion-category-section">
        <div className="fashion-section-heading">
          <div><p className="fashion-eyebrow">ВАШ ГАРДЕРОБ</p><h2>Знайдіть свій образ</h2></div>
          <LocalizedClientLink className="fashion-text-link" href="/store">Усі товари <span aria-hidden="true">↗</span></LocalizedClientLink>
        </div>
        <ul className="fashion-category-grid">
          {categories.map((category) => (
            <li key={category.handle}>
              <LocalizedClientLink href={"/categories/" + category.handle} className="fashion-category">
                <span className="fashion-category-number">{category.number}</span>
                <span className="fashion-category-title">{category.title}</span>
                <span aria-hidden="true" className="fashion-category-arrow">↗</span>
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
