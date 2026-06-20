Objetivo del proyecto
Construir una experiencia de reservas tipo Airbnb con 3 vistas en Next.js 16 (App Router), TypeScript y Tailwind CSS, mobile first, funcional e interactiva.

Descripcion de las 3 paginas
1. Home (/)
Muestra colecciones destacadas y cards de alojamientos. El usuario explora opciones, ajusta zona/huespedes y navega al catalogo o al detalle.

2. Catalogo (/catalog y /catalogo)
Muestra resultados de busqueda con filtros interactivos. En desktop presenta layout en 2 columnas (listado + mapa); en mobile prioriza listado con mapa expandible y boton flotante "Ver mapa".

3. Detalle de habitacion (/detalle/[id])
Muestra galeria de imagenes, informacion completa del alojamiento, servicios, selector de fechas, ajuste de huespedes y resumen de costos para reserva.

Componentes principales por vista (referencia Airbnb)
Home
- Header sticky con logo textual, barra de busqueda, acciones de usuario.
- Hero/intro de busqueda rapida.
- Secciones de colecciones.
- Card de alojamiento reutilizable.

Catalogo
- Header sticky con buscador compacto y boton de filtros.
- Panel de filtros desplegable (zona, huespedes, precio, rating).
- Grid de cards reutilizables con seleccion activa.
- Mapa interactivo con burbujas de precio clicables.
- Boton flotante mobile para ver/expandir mapa.

Detalle
- Header sticky.
- Galeria de imagenes (desktop mosaico, mobile carrusel simple por miniaturas).
- Bloque de informacion principal (titulo, rating, metadatos, etiquetas).
- Bloque de servicios.
- Card de reserva (fechas, huespedes, total calculado).

Perfil de usuario y objetivo en la plataforma
La plataforma esta orientada a viajeros que quieren comparar rapidamente alojamientos por zona, precio y valoracion, para tomar una decision de reserva con la menor friccion posible desde mobile o desktop.

Especificacion visual validada - Home (/)
- Navbar superior con logo, campo de busqueda en tiempo real y menu de usuario.
- Campo de busqueda conectado a estado local para filtrar tarjetas en cada pulsacion.
- Fila horizontal de categorias con icono + etiqueta y estado activo resaltado.
- Cuadricula responsive de tarjetas reutilizables.
- Carga simulada con useEffect + setTimeout y estado de carga.

Especificacion visual validada - Catalogo (/catalogo)
- Cabecera de resultados con contador de alojamientos.
- Control de ordenamiento por precio ascendente/descendente usando estado local.
- Reutilizacion del componente de tarjeta de alojamiento.
- Mapa a la derecha en desktop y debajo/listado en mobile con opcion de ampliar.

Especificacion visual validada - Detalle (/detalle/[id] y /rooms/[id])
- Carga por id de URL con useEffect + setTimeout y estado de carga.
- Galeria superior con estado local y botones Anterior/Siguiente.
- Cabecera de alojamiento con titulo, rating, reseñas y ubicacion.
- Fila de anfitrion con avatar placeholder, nombre y años como anfitrion.
- Servicios como cuadricula de pares icono + etiqueta.
- Tarjeta de reserva con precio, contador de huespedes, fechas y CTA.

Navegacion validada
- Click en tarjetas desde Home y Catalogo navega al detalle.
- Navegacion interna usando Link de Next.js.
- Boton de vuelta al catalogo en pagina de detalle.

Calidad de codigo - estado actual
- Componentes de detalle divididos en archivos dentro de /components/room.
- Pendiente de refactor adicional para cumplir limite sugerido de ~80 lineas en:
	app/page.tsx, app/catalogo/page.tsx y components/StayHeader.tsx.

Especificacion de componentes

Home - jerarquia de layout
HomePage
- StayHeader
- CategoryFilterRow (bloque de botones de categoria)
- HeroSearchPanel
- StayGridSection
	- StayCard[]

Home - componentes y props
HomePage
- props: sin props (componente de ruta)
- estado principal: selectedZone, guestCount, searchText, activeCategory, loading, allStays, visibleStays

StayHeader
- props:
	- locationLabel: string
	- dateLabel: string
	- guestsLabel: string
	- showFiltersButton?: boolean
	- onToggleFilters?: () => void
	- showCategoryTabs?: boolean
	- searchValue?: string
	- onSearchValueChange?: (value: string) => void
	- searchPlaceholder?: string
- rol de layout: cabecera sticky global reutilizada por Home, Catalogo y Detalle

StayCard
- props:
	- stay: Stay
	- selected?: boolean
	- showMeta?: boolean
- rol de layout: tarjeta reutilizable de alojamiento, usada en grids de Home y Catalogo

Catalogo - jerarquia de layout
CatalogPage
- StayHeader
- FiltersPanel (desplegable)
- CatalogMainGrid (desktop 2 columnas / mobile 1 columna)
	- ListingColumn
		- ResultsHeader
		- MobileMapBlock
			- MapPanel
		- StayCardGrid
			- StayCard[]
		- MobileFloatingMapButton
	- MapColumn (desktop)
		- MapPanel
		- MapActionsRow

Catalogo - componentes y props
CatalogPage
- props: sin props (componente de ruta)
- estado principal: showFilters, mapExpanded, showMobileMap, selectedZone, selectedGuests, maxPrice, onlyTopRated, sortOrder, selectedStayId

MapPanel
- props:
	- stays: Stay[]
	- selectedId: string | null
	- onPick: (id: string) => void
	- onOpenStay?: (id: string) => void
	- fullScreen?: boolean
- rol de layout: mapa interactivo con pan/zoom, marcadores de precio anclados a coordenadas

Detalle - jerarquia de layout
DetailPage
- StayHeader
- RoomHeader
- RoomGallery
- DetailSplitLayout (desktop 2 columnas)
	- ContentColumn
		- HostInfoRow
		- StayFactsBlock
		- AmenitiesGrid
		- GuestReviews
	- AsideColumn
		- ReservationCard

Detalle - componentes y props
DetailPage
- props: sin props (componente de ruta dinamica)
- estado principal: loadedStay (carga por id de URL)

RoomHeader
- props:
	- stay: Stay
- rol de layout: cabecera de detalle (titulo, rating, ubicacion, acciones)

RoomGallery
- props:
	- title: string
	- images: string[]
- estado local: imageIndex
- rol de layout: galeria principal con navegacion Anterior/Siguiente y miniaturas

HostInfoRow
- props:
	- hostName: string
	- hostYears: number
- rol de layout: resumen de anfitrion

AmenitiesGrid
- props:
	- amenities: Array<{ icon: string; label: string }>
- rol de layout: cuadricula de servicios

GuestReviews
- props:
	- overallScore: number
	- totalReviews: number
	- reviews: Array<{ user: string; score: number; date: string; text: string }>
- rol de layout: calificaciones y opiniones de huespedes

ReservationCard
- props:
	- nightlyPrice: number
- estado local: checkIn, checkOut, guests
- rol de layout: panel de reserva con resumen de costos

Modelos de datos usados por componentes
Stay
- id: string
- title: string
- zone: string
- city: string
- country: string
- description: string
- guests: number
- bedrooms: number
- beds: number
- baths: number
- rating: number
- reviews: number
- distanceKm: number
- nightlyPrice: number
- totalNights: number
- tags: string[]
- images: string[]
- latitude: number
- longitude: number

