import CustomInput from '@/Components/_GlobalCompoents/Inputs/CustomInput';

const LoginScreen = () => {
  return (
    <>
      <CustomInput title={'Kullanıcı Adı'} />
      <CustomInput title={'Şifre'} />
    </>
  );
};

export default LoginScreen;
