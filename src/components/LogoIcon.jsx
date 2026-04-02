export default function LogoIcon({ size = 36, className = '' }) {
    return (
        <img
            src="https://imgur.com/T5oYa17.jpg"
            alt="Facundo París Propiedades logo"
            width={size}
            height={size}
            className={className}
            style={{ objectFit: 'contain' }}
        />
    )
}