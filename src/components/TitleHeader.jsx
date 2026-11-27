/**
 * A reusable section header component.
 * Displays a small sub-heading badge above a larger main title.
 * 
 * @param {Object} props - Component properties.
 * @param {string} props.title - The main heading text.
 * @param {string} props.sub - The sub-heading text displayed in a badge.
 */
const TitleHeader = ({ title, sub }) => {
    return (
        <div className='flex flex-col items-center gap-5'>
            <div className="hero-bagde">
                <p>{sub}</p>
            </div>

            <h2 className="font-semibold md:text-5xl text-3xl">{title}</h2>
        </div>
    )
}

export default TitleHeader