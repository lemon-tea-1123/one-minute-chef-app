import chef from '../assets/chef.png';

export default function Header(){

    return(
        <header className='Header'>
            <img src={chef} alt="Chef icon" />
            <h1>One minute Chef</h1>


        </header>
    )
}