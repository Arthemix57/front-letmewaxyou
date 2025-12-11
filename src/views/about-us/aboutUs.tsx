
import { useTranslation } from 'react-i18next';
import './aboutUs.css';
import aboutUsLeft from './aboutus-1.png';

function AboutUs() {
    const { t } = useTranslation(['aboutus']);
    return <div className="About-Us-Container">
        <div className='About-Us-Left'>
            <div className='About-Us-Left-Container'>
                <img className='About-Us-Left-Image' src={aboutUsLeft}></img>
            </div>
        </div>
        <div className="About-Us-Items">
            <div className="About-Us-Item">
                <div className="About-Us-Item-Title">
                    {t('aboutus.title')}
                </div>
                <p> {t('aboutus.content')}</p>
            </div>
        </div>
    </div>;
}

export default AboutUs;
