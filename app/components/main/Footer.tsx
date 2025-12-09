const Footer = () => {
    return (
			<footer className='footer bg-gray-800 text-white py-8 mt-auto'>
				{/* Seccion Principal */}
				<div className='container mx-auto px-4'>
					<div className='grid grid-cols-1 md:grid-cols-3 gap-9 mb-8'>

						{/* Información de la tienda */}
						<div>
							<h3 className='text-xl font-bold mb-4'>Tienda Online</h3>
							<p className='text-gray-300 text-sm'>
								Tu tienda de confianza para productos de calidad
							</p>
						</div>
						{/* Enlaces rápidos */}
						<div>
							<h4 className='font-semibold mb-4'>Enlaces</h4>
							<ul className='space-y-2'>
								<li>
									<a href="/" className='text-gray-300 hover:text-white transition-colors'>Inicio</a>
								</li>
								<li>
									<a href="/" className='text-gray-300 hover:text-white transition-colors'>Productos</a>
									
								</li>
								<li>
									<a href="/" className='text-gray-300 hover:text-white transition-colors'></a>
								</li>
							</ul>
						</div>

						{/* Columna 3 */}

						<div>
							<h4 className='font-semibold mb-4'>Contacto</h4>
							<div className='space-y-2 text-sm text-gray-300'>
1								<p> info@mitienda.com</p>
								<p> +34 123 456 789</p>
							</div>
						</div>

						<div className='border-t border-gray-700 pt-6 justify-center'>
							<div className='text-center text-gray-400 text-sm'>
							<p>&copy; 2024 Mi Tienda Online. Todos los derechos reservados.</p>
							</div>
						</div>


					</div>
				</div>
			</footer>
    );
}

export default Footer;