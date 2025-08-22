import CartMenu from "@/components/Common/CartMenu";
import Footer from "@/components/Common/Footer";
import Header from "@/components/Header/Header";

export default function RootLayout({children}:{children:React.ReactNode}){
    return (
        <>
            <Header></Header>
            {children}
            <CartMenu></CartMenu>
            <Footer></Footer>
        </>
    )
}