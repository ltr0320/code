                try {
                    const userAvatarImg = userAvatar.querySelector('img');
                    if (userAvatarImg) {
                        // 获取保存的头像URL
                        const savedAvatar = localStorage.getItem('userAvatar');
                        if (savedAvatar) {
                            userAvatarImg.src = savedAvatar;
                            console.log('已加载用户自定义头像');
                        } else {
                            // 使用默认头像
                            userAvatarImg.src = 'images/default-avatar.svg';
                            
                            // 添加错误处理，如果SVG加载失败则使用PNG备份
                            userAvatarImg.onerror = function() {
                                console.warn('SVG头像加载失败，使用PNG备份');
                                this.src = 'images/default-avatar.png';
                                // 移除错误处理器以避免循环
                                this.onerror = null;
                            };
                            
                            console.log('使用默认头像');
                        }
                    }
                } catch (avatarError) {
                    console.error('加载用户头像时出错:', avatarError);
                } 