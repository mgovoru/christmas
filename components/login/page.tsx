'use client';

import React, { useState } from 'react';
import type { FormProps } from 'antd';
import { Button, Form, Input, message } from 'antd';
import { useRouter } from 'next/navigation';

type FieldType = {
  username?: string;
  password?: string;
};

const FormLogin: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onFinish: FormProps<FieldType>['onFinish'] = async (values) => {
    setLoading(true);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: values.username,
          pass: values.password,
        }),
      });

      if (res.ok) {
        message.success('Добро пожаловать, Кристина! 🎄');
        setTimeout(() => {
          router.push('/welcome');
        }, 500);
      } else {
        message.error('Неверный логин или пароль 😢');
      }
    } catch (err) {
      message.error('Ошибка соединения');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Вынесли стили лейбла в переменную для удобства и немного уменьшили шрифт для мобильных
  const labelStyle = {
    marginBottom: '8px',
    color: '#fff',
    fontWeight: '700',
    fontSize: '18px', // Было 22px, 18px намного лучше смотрится на телефоне
  };

  return (
    <Form
      name='basic'
      labelCol={{ span: 24 }}
      wrapperCol={{ span: 24 }}
      // ИСПРАВЛЕНО: убрали height: '30vh', заменили ширину на 100% с паддингами
      style={{ 
        width: '100%', 
        maxWidth: '500px', 
        padding: '0 16px', 
        boxSizing: 'border-box' 
      }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      autoComplete='off'
      layout='vertical'
    >
      <Form.Item<FieldType>
        label={<span style={labelStyle}>Кристина, введи логин</span>}
        name='username'
        rules={[{ required: true, message: 'Пожалуйста, введи логин!' }]}
      >
        <Input size='large' placeholder="Логин" />
      </Form.Item>

      <Form.Item<FieldType>
        label={<span style={labelStyle}>Кристина, введи пароль</span>}
        name='password'
        rules={[{ required: true, message: 'Пожалуйста, введи пароль!' }]}
      >
        <Input.Password size='large' placeholder="Пароль" />
      </Form.Item>

      <Form.Item style={{ marginBottom: 0 }}>
        <Button
          type='primary'
          htmlType='submit'
          loading={loading}
          style={{
            color: '#fff',
            fontWeight: '700',
            fontSize: '18px', // Чуть уменьшили для гармонии
            backgroundColor: '#ff4d4f', // Стандартный красный antd, можно вернуть 'red'
            height: '48px',
            width: '100%',
            borderRadius: '8px', // Скругление выглядит современнее на мобильных
          }}
        >
          Нажимай, чтобы войти
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormLogin;