import type {Metadata} from 'next';
import './globals.css';
const title='Benjamín Omori | Ingeniero en Informática';
const description='Portafolio profesional de Benjamín Omori, Ingeniero en Informática especializado en desarrollo web, aplicaciones, bases de datos, ciberseguridad y soluciones tecnológicas.';
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL;
export const metadata:Metadata={metadataBase:new URL(siteUrl||'http://localhost:3000'),title,description,authors:[{name:'Benjamín Omori Riffo'}],...(siteUrl?{alternates:{canonical:siteUrl}}:{}),openGraph:{title,description,type:'website',locale:'es_CL',images:[{url:'/og-image.png',width:1200,height:630,alt:title}]},twitter:{card:'summary_large_image',title,description,images:['/og-image.png']},icons:{icon:'/favicon.svg'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="es"><body>{children}</body></html>}
