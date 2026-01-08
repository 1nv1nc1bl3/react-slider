import { useEffect, useState } from 'react';
import { shortList, list, longList } from '../../data';
import { FaQuoteRight } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Carousel = () => {
    const [people, setPeople] = useState(longList);
    const [currPerson, setCurrPerson] = useState(0);

    const prevSlide = () => {
        // if (currPerson > 0) setCurrPerson(currPerson - 1);
        setCurrPerson((prevPerson) => {
            const newPerson = (prevPerson - 1 + people.length) % people.length;
            return newPerson;
        });
    };
    const nextSlide = () => {
        setCurrPerson((prevPerson) => {
            const newPerson = (prevPerson + 1) % people.length;
            return newPerson;
        });
    };

    // autoplay
    // useEffect(() => {
    //     let sliderId = setInterval(() => {
    //         nextSlide();
    //     }, 3500);
    //     return () => {
    //         clearInterval(sliderId);
    //     };
    // }, [currPerson]);

    return (
        <section className='slider-container'>
            {people.map((person, index) => {
                const { id, image, name, title, quote } = person;
                return (
                    <article
                        className='slide'
                        style={{
                            transform: `translateX(${
                                100 * (index - currPerson)
                            }%)`,
                            opacity: index === currPerson ? 1 : 0,
                            visibility:
                                index === currPerson ? 'visible' : 'hidden',
                        }}
                        key={id}
                    >
                        <img className='person-img' src={image} alt={name} />
                        <h5 className='name'>{name}</h5>
                        <p className='title'>{title}</p>
                        <p className='text'>{quote}</p>
                        <FaQuoteRight className='icon' />
                    </article>
                );
            })}
            <button
                type='button'
                className='prev'
                style={{
                    opacity: `${currPerson === 0 ? 0.2 : 1}`,
                    pointerEvents: `${currPerson === 0 ? 'none' : 'all'}`,
                }}
                onClick={prevSlide}
            >
                <FiChevronLeft />
            </button>
            <button
                type='button'
                className='next'
                style={{
                    opacity: `${currPerson === people.length - 1 ? 0.2 : 1}`,
                    pointerEvents: `${
                        currPerson === people.length - 1 ? 'none' : 'all'
                    }`,
                }}
                onClick={nextSlide}
            >
                <FiChevronRight />
            </button>
        </section>
    );
};

export default Carousel;
