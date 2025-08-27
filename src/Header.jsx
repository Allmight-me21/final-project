

export default function Header(){
    return(
        <>
            <header className="">
                <nav className="flex h-30 p-10 border-b border-gray-200 ml-15">
                    <section className="">
                        <h1 className="text-4xl font-bold">sneakers</h1>
                    </section>
                    <section className="ml-20 mt-3 text-gray-500">
                        <a href="" className="p-3 hover:border-b hover:border-orange-500 pb-11">Collections</a>
                        <a href="" className="p-3 hover:border-b hover:border-orange-500 pb-11">Men</a>
                        <a href="" className="p-3 hover:border-b hover:border-orange-500 pb-11">Women</a>
                        <a href="" className="p-3 hover:border-b hover:border-orange-500 pb-11">About</a>
                        <a href="" className="p-3 hover:border-b hover:border-orange-500 pb-11">Contact</a>
                    </section>
                    <section className="flex ml-170">
                        <img src="cart.png" alt="" className=" mt-3 size-6"/>
                        <img src="image-avatar.png" alt="" className="ml-15 m-aut0 size-10 rounded-3xl hover:border hover:border-orange-700 rounded-5xl"/>
                    </section>
                </nav>
            </header>
        </>
    )
}