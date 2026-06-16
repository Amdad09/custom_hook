import useOnlineStatus from "../hooks/useOnlineStatuse";

const SaveButton = () => {
    const isOnline = useOnlineStatus();
    const handleClick = () => {
        console.log('It is online or not......');
    }
  return <button disabled={!isOnline} onClick={handleClick}>{isOnline ? 'Save progress' : 'Reconnecting...'} </button>;
};

export default SaveButton;