import OldTwinter from './extension/old-twitter';
import Twinter from './extension/twinter';
import Options from './extension/options';

if (document.querySelector('#react-root')) new OldTwinter(Options);
else new Twinter(Options);
