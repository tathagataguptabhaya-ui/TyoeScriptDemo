import {type Person} from '../types/Person'

function Profile1(){
    const person1:Person={
        name:"Priya Gupta",
        age:34,
        hobbies:["reading","cooking"],
        membershipTier:"Free"
    };
    return(
        <section className='bg-blue-50 w-1/2'>
            <h1>{person1.name}</h1>
            <h3>{person1.age}</h3>
            <p>{person1.hobbies[0]}</p>
            <p>{person1.hobbies[1]}</p>
            <p>{person1.membershipTier}</p>
        </section>
    );
}

export default Profile1;