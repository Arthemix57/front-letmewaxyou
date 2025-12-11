
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './landing.css';
import landing from './landing.mp4';
import left from './left.jpg';
import Icon from './logo_text_white.png';
import right from './right.jpg';

function LandingPage() {
    const eventDate = new Date('2023-11-25T20:30:00');
    const [t] = useTranslation('landing');
    const getCount = () => {
        const today = new Date();
        const sc = Math.floor((Math.abs(eventDate.getTime() - today.getTime())) / (1000) % (60));
        const mn = Math.floor((Math.abs(eventDate.getTime() - today.getTime())) / (1000 * 60) % (60));
        const h = Math.floor((Math.abs(eventDate.getTime() - today.getTime())) / (1000 * 60 * 60));
        // const j = Math.floor((Math.abs(eventDate.getTime() - today.getTime())) / (1000 * 60 * 60 * 24));
        return {
            sc,
            mn,
            h,
            // j
        };
    };
    const [decompte, setDecompte] = useState<{
        sc: number,
        mn: number,
        h: number,
        // j: number
    }>(getCount());

    useEffect(() => {
        const interval = setInterval(() => {
            setDecompte(getCount());
        }, (1000));
        return () => clearInterval(interval);
    }, []);
    return <div className="Landing-Holder">
        <div className="Landing-Title text-yellow">
            Let Me Wax You
        </div>
        <div className="w-100 text-center text-yellow Landing-Date">{t('landing.date')}</div>
        <div className="w-100 text-center text-yellow">PARIS</div>
        <div className="d-flex w-100 Landing-First-Container pt-2">
            <div className="Landing-Margin"></div>
            <div className="Landing-Left-Img-Container">
                <div className=" ">
                    <img className="mh-100 mw-100" src={left} alt="p1" />
                </div>
            </div>
            <div className="Landing-Video-Container">
                <div className="Video-Holder ">
                    <video controls muted className="h-100 mw-100 mh-100" preload="metadata">
                        <source className="" src={landing + '#t=0.5'} type="video/mp4" ></source>
                    </video>
                </div>
            </div>
            <div className="Landing-Right-Img-Container">
                <div className="">
                    <img className=" mh-100 mw-100" src={right} alt="p2" />
                </div>
            </div>
            <div className="Landing-Margin"></div>
        </div>
        <div className="d-flex flex-column w-100 pt-4">
            <div className="w-100 d-flex justify-content-center">
                <p className='Body-text'>
                    {t('landing.body')}
                </p>
            </div>
        </div>
        <div className="w-100 d-flex justify-content-center">
            <img src={Icon} alt='logo' className='Landing-Logo-Img' />
        </div>
        <div className="d-flex  flex-column w-100 pt-4">
            <div> <span className='text-bold'>3...2...1...SLAY !</span> </div>
            <div><span className='text-bold'>{t('landing.count.title1')}<span className='text-red'> {t('landing.count.title2')} </span>{t('landing.count.title3')}</span></div>
            <div className="w-100 text-center text-bold d-flex justify-content-center">
                {/* <div className="timer-column">
                    <div>{decompte.j}</div>
                    <div className="timer-def">[{t('landing.count.day')}]</div>
                </div>
                <div className="timer-column">
                    <div>:</div>
                </div> */}
                <div className="timer-column">
                    <div>{String(decompte.h + '').padStart(2, '0')}</div>
                    <div className="timer-def">[{t('landing.count.hr')}]</div>
                </div>
                <div className="timer-column">
                    <div>:</div>
                </div>
                <div className="timer-column">
                    <div>{String(decompte.mn + '').padStart(2, '0')}</div>
                    <div className="timer-def">[{t('landing.count.mn')}]</div>
                </div>
                <div className="timer-column">
                    <div>:</div>
                </div>
                <div className="timer-column">
                    <div>{String(decompte.sc + '').padStart(2, '0')}</div>
                    <div className="timer-def">[{t('landing.count.sc')}]</div>
                </div>
            </div>
        </div>
    </div>;
}
export default LandingPage;
