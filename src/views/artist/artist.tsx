
import { useTranslation } from 'react-i18next';
import './artist.css';
import djMasta from './djMasta.jpeg';
import abatcha from './abatcha.jpeg';
import smelo from './smelo.jpg';
import bdc from './bdc.jpeg';
import background from './background.jpg';

const artistItem: { name: string, link: string, image: string, description: string }[] = [
    {
        name: 'DJ',
        link: 'https://mastapremier.com/',
        image: djMasta,
        description: 'dj',
    }, {
        name: 'SMELO a.k.a Mr.NJOKA',
        link: 'https://fr-fr.facebook.com/EmpireWeAre/',
        image: smelo,
        description: 'smelo',
    }, {
        name: 'Saïdou Abatcha',
        link: 'https://www.facebook.com/SaidouAbatchaOFFICIEL',
        image: abatcha,
        description: 'abatcha',
    }, {
        name: 'BDC',
        link: 'https://www.facebook.com/BDCamer/',
        image: bdc,
        description: 'bdc',
    },
];

function Artist() {
    const { t } = useTranslation(['artist']);
    return <div className="Artist-Holder">
            {artistItem.map((it, key) => {
                return <div key={'Artist' + key} className="Artist-Item">
                    <div className="Artist-Item-Img-Holder">
                        <img className="Artist-Item-Img" src={it.image} alt="." />
                    </div>
                    <div className="Artist-Item-Body">
                        <div className="Artist-Item-Title">{it.name}</div>
                        <div>
                            <div className="Artist-Item-Link">{it.link}</div>
                            <p className="Artist-Item-Description">{t('artist.' + it.description)}</p>
                        </div>
                    </div>

                </div>;
            })}
        </div>;
}
export default Artist;
